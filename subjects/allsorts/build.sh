#!/bin/bash
# Needs clang and "pip install ziglang". Makes web/synth.wasm (web) and build/libsynth.so (for the tests).
set -e; cd "$(dirname "$0")"; mkdir -p build dist; python3 engine/params.py
F="-O3 -ffast-math -fno-finite-math-only -fno-exceptions -fno-rtti -std=c++17"
python3 -m ziglang c++ -target wasm32-wasi $F -msimd128 -mexec-model=reactor -Wl,--export-dynamic -Wl,-z,stack-size=131072 -s engine/synth.cpp -o build/synth.wasm &
clang++ $F -march=native -shared -fPIC engine/synth.cpp -o build/libsynth.so &
wait %1; wait %2; cp build/synth.wasm web/synth.wasm; ls -la build/
