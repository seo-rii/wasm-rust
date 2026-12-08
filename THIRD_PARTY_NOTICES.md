# Third-party notices

The [MIT license](./LICENSE) covers original work by the wasm-rust project. Third-party components
retain their upstream copyrights, licenses, and notices, including when distributed as WebAssembly,
JavaScript, or files inside a runtime pack.

| Component | Where it is used | License information |
| --- | --- | --- |
| Rust compiler and standard library | `runtime/rustc/` and host or target sysroot libraries | Rust generally offers MIT or Apache-2.0. Included third-party code has additional terms. See [Rust notices](./licenses/toolchain/rust/). |
| LLVM `llc`, `lld`, and compiler runtime | `runtime/llvm/` and target link inputs | Apache-2.0 with LLVM exceptions, with additional notices for included components. See [LLVM notices](./licenses/toolchain/llvm/). |
| Emscripten and WASI libraries | JavaScript glue, linker data, and target libraries such as `libc.a` | See the [toolchain notices](./licenses/toolchain/README.md) for Emscripten, wasi-libc, and their components. |
| `@bjorn3/browser_wasi_shim` 0.4.2 | `vendor/browser_wasi_shim/` | This distribution uses upstream's [MIT option](./licenses/javascript/browser-wasi-shim-MIT.txt). |
| `@bytecodealliance/jco` 1.17.3 and `@bytecodealliance/preview2-shim` 0.17.8 | Browser component tools, preview1 adapter, and preview2 shims | Apache-2.0 with LLVM exception. The bundled Synckit code has a separate MIT notice. See the [JavaScript notices](./licenses/javascript/README.md). |

The build packages a custom Rust compiler and can change its imported WebAssembly memory limit.
It also rewrites JavaScript import paths for browser loading. The table lists the JavaScript
versions in this source revision. The older `v0.1.0` release contains the browser WASI shim, Rust,
and LLVM, and predates the addition of jco and the preview2 shim.

The Rust build, LLVM tools, and WASI SDK can be supplied from external caches. The original release
does not identify the source revision of every binary. When redistributing a build,
keep the notices for the actual toolchain, sysroot, adapters, and linked libraries alongside these
files. If you substitute a different binary or SDK, include its accompanying license and attribution
files as well.
