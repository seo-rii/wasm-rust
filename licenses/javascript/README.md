# Browser vendor licenses

| Distributed files | Component and attribution | License text |
| --- | --- | --- |
| `vendor/browser_wasi_shim/` | `@bjorn3/browser_wasi_shim` 0.4.2, by bjorn3 and contributors. Upstream offers MIT or Apache-2.0. This distribution uses MIT. | [MIT](browser-wasi-shim-MIT.txt) |
| `vendor/jco/` | `@bytecodealliance/jco` 1.17.3, by the Jco contributors. Includes the Wasmtime WASI Preview 1 command adapter. | [Apache-2.0 with LLVM exceptions](Bytecode-Alliance-Apache-2.0-with-LLVM-exception.txt) |
| `vendor/preview2-shim/lib/` | `@bytecodealliance/preview2-shim` 0.17.8, by the Jco contributors. | [Apache-2.0 with LLVM exceptions](Bytecode-Alliance-Apache-2.0-with-LLVM-exception.txt) |
| `vendor/preview2-shim/lib/synckit/index.js` | Based on Synckit. Copyright (c) 2021 UnTS. | [MIT](synckit-MIT.txt) |

## Upstream sources

The browser WASI shim identifies bjorn3 as the package author. Its MIT text is reproduced as published. [Package metadata](https://github.com/bjorn3/browser_wasi_shim/blob/4a55f2a519d0ddfa7e4609c42e0c9769c37c9ae8/package.json) · [MIT license](https://github.com/bjorn3/browser_wasi_shim/blob/4a55f2a519d0ddfa7e4609c42e0c9769c37c9ae8/LICENSE-MIT)

Jco and preview2-shim distribute the same Apache-2.0 text with LLVM exceptions. The preview2-shim copy of Synckit carries its own MIT notice. [Jco license](https://github.com/bytecodealliance/jco/blob/ce13069c5dc80a7a0d9f5228283617805386645e/LICENSE) · [Preview2-shim license](https://github.com/bytecodealliance/jco/blob/46070681a66485c254435533909cd9cfdc200979/packages/preview2-shim/LICENSE) · [Synckit notice](https://github.com/bytecodealliance/jco/blob/46070681a66485c254435533909cd9cfdc200979/packages/preview2-shim/lib/synckit/index.js#L1-L23)

The command adapter copied from Jco has SHA-256 `b391794bf40029766403da7353eb2e1da17067844b78e19eaf9d934c25c4055d`. The same binary is present in Jco's release source. The Wasmtime source pinned by Jco's adapter update carries the Apache-2.0 license with LLVM exceptions reproduced above. [Bundled adapter](https://github.com/bytecodealliance/jco/blob/ce13069c5dc80a7a0d9f5228283617805386645e/packages/jco/lib/wasi_snapshot_preview1.command.wasm) · [Jco toolchain update](https://github.com/bytecodealliance/jco/commit/63cb4d11c2358e01f256d1236a35d9448c5f5935) · [Wasmtime license](https://github.com/bytecodealliance/wasmtime/blob/4b6e96151f53705fc8c245e5d8efef31b0637eed/LICENSE)
