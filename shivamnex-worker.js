// ShivamNex's public chat runs in the visitor's browser, without local CLI tools.
let engine = null, runtime = null, working = false;
const tell = (type, data = {}) => self.postMessage({type, ...data});
async function load(device) {
  runtime ||= await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1');
  runtime.env.allowLocalModels = false;
  runtime.env.useBrowserCache = true;
  if (runtime.env.backends.onnx?.wasm) runtime.env.backends.onnx.wasm.numThreads = 1;
  const files = new Map();
  engine = await runtime.pipeline('text-generation', 'onnx-community/Qwen2.5-0.5B-Instruct', {
    device, dtype: 'q4',
    progress_callback: p => {
      if (p.status === 'progress' && Number.isFinite(p.loaded) && p.total > 0) {
        files.set(p.file, {loaded: p.loaded, total:p.total});
        const values = [...files.values()];
        const loaded = values.reduce((s,f)=>s+f.loaded,0), total = values.reduce((s,f)=>s+f.total,0);
        tell('progress',{text:'Downloading model…',percent:Math.min(99,Math.round(100*loaded/total))});
      } else if (p.status === 'initiate') {
        tell('progress',{text:'Preparing model files…'});
      } else if (p.status === 'done') {
        tell('progress',{text:'Preparing inference runtime…'});
      }
    }
  });
  tell('ready',{device});
}
self.addEventListener('message', async ({data}) => {
  if (working) return;
  working = true;
  try {
    if (data.type === 'load') { await load(data.device); }
    else if (data.type === 'generate') {
      if (!engine) throw new Error('Load the model first.');
      const stream = new runtime.TextStreamer(engine.tokenizer, {
        skip_prompt:true, skip_special_tokens:true,
        callback_function: text=>tell('token',{text})
      });
      const result = await engine(data.messages, {
        max_new_tokens:180, do_sample:false, repetition_penalty:1.15,
        return_full_text:false, streamer:stream
      });
      const generated = result?.[0]?.generated_text;
      const text = typeof generated === 'string' ? generated : Array.isArray(generated) ? generated.at(-1)?.content : '';
      tell('complete',{text: typeof text === 'string' ? text.trim() : ''});
    }
  } catch(e) {
    tell('error',{stage:data.type,text:e instanceof Error ? e.message : String(e)});
  } finally { working=false; }
});
