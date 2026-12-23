# CodeZario
Practice C with CSIT 121 review, CSIT 122 previews, and C Battle Royal.
Use a modern browser. Sign in with GitHub or Google, pick a theme, and choose C.
C runs on the user's device. The first compile downloads the WebAssembly compiler.
The theme and language follow the account; drafts and history stay in the browser.
There is no Docker requirement for the hosted version.

## Third-party software
Runno (@runno/runtime 0.10.3), locally adapted for multi-file C: https://github.com/taybenlor/runno
Runno-hosted Clang/LLD and WASI sysroot: https://runno.dev/langs/ ; upstream package https://wasmer.io/taybenlor/runno-clang
Compiler fork and build provenance: https://github.com/binji/wasm-clang and https://github.com/binji/llvm-project
LLVM component and WASI notices: vendor/runno/
Ace and Supabase JavaScript client notices: vendor/
