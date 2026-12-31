---
title: "Introducing Armature: a native backend written in Coil"
description: "How Armature came about, why I want to replace Cranelift, and what the compiler written in Coil can already do with its new backend."
date: 2026-12-31
---

# Introducing Armature: a native backend written in Coil

When I [started Coil](/blog/how-coil-got-here), I was interested in how an interpreter worked. There wasn't much more to it than that. The first attempts were in C, and the one that stuck was in Rust. Eventually that turned into a language, a compiler and a bytecode VM.

At the beginning of December Coil [got rid of its VM](/blog/native-code-and-three-weeks-of-features). Cranelift made that possible without the need for a custom code generator. Since then, much of what went into a Coil program has changed. Its runtime is now written in Coil, and there is a separate effort to write the compiler itself in Coil.

[Armature](https://github.com/ardax-corp/armature) is the next part of that work. It is a native code generator written in Coil. My intention is to replace Cranelift with Armature.

## Why bother?

Cranelift has served Coil well. It got Coil running on different machines early on, leaving more time to spend on the language instead of on instruction encodings and register allocation. Building a new backend means taking on a lot of work that Cranelift's developers have already done.

As I worked on the native compiler, I kept running into details I wanted to change in the backend. For example, Coil keeps a pointer to its runtime context in `r15` on x86-64 and `x21` on AArch64. Stock Cranelift copies that register to a temporary on each read. Coil [carries a patch to Cranelift](https://github.com/ardax-corp/coil-lang/blob/main/docs/internals/native.md) so the stack check and the check after a call can read from it directly. It is a fairly small change, but it illustrates the kind of control I'd like over the native path.

The work on memory, function calls and vector operations raised similar questions. Coil's compiler often already knows things about a value that would be useful to a code generator. I'd like that information to reach the generated code without the extra machinery needed to express it through another backend.

Armature gives Coil control over instruction selection, register allocation and the layout of a function. A change to the compiler can be followed all the way down to the machine instructions it produces.

Coil still decides what a program means. The compiler works out its types and ownership rules, and the runtime handles things like allocation and tasks. Armature takes the resulting intermediate representation and generates the machine code. Roughly:

```text
Coil source
    |
    v
Coil frontend
    |
    v
MIR
    |
    v
Armature
    |
    +--> object file --> linker --> executable
    |
    +--> machine code in memory (JIT)
```

The runtime is compiled through that path too. Calls into the operating system and C libraries still use their native interfaces.

## Writing it in Coil

A lot of Coil's development comes from trying to write useful tools in the language. There is [spool](https://github.com/ardax-corp/spool), Coil's package manager, and [wire](https://github.com/ardax-corp/wire), its build tool. Armature is a different kind of program to put through the compiler.

It spends its time walking graphs, moving things into registers, writing bytes into buffers and reading back binary data. Quite a few of the things I wanted Coil to be good at turn up in a code generator. If one of them is awkward to write, or needlessly expensive, that's an actual use case to work from.

I'd like Armature to be usable without Coil's frontend too. It accepts a typed representation of functions, including calls to C, and can emit ELF, Mach-O and COFF objects. Another frontend should be able to supply its own functions without needing to know about the syntax of Coil.

## Where it stands

The first pieces are already running together. On the `feature/self-hosted` branch, the [compiler written in Coil can now take its own MIR through Armature](https://github.com/ardax-corp/coil-lang/pull/3906) and produce an executable on x86-64 Linux. [`coil run`](https://github.com/ardax-corp/coil-lang/pull/3908) can compile and run a program in memory, without going through an object file and a linker. [`coil test`](https://github.com/ardax-corp/coil-lang/pull/3909) can use that path as well.

The initial ahead-of-time comparison reported 2,767 optimized programs from the test and example corpus producing the same results with Armature and Cranelift. The new Linux test runner got 8,282 of 8,323 results right. There are still 38 compile-fail differences, two known tuple-identity differences and one missing generated contract test.

Armature can generate code for AArch64 and RV64 Linux, x86-64 Windows, and both Intel and Apple silicon Macs. The compiler's cross-target checks have run Linux programs under QEMU and Windows programs under Wine; the macOS checks have linked programs but not yet run them. The in-memory compiler is currently at x86-64 Linux. These are development results, and what is in the feature branch is not yet what ships with Coil.

## The cost of compiling

One interesting result from the early work is how much memory the compiler uses. From the [December 31 development measurements](https://github.com/ardax-corp/coil-lang/pull/3908), with optimized packages and the compiled runtime kept between builds:

| Program | Coil + Cranelift | Coil + Armature |
| --- | --- | --- |
| wire | 5.1 s, 346 MiB | 10.5 s, 163 MiB |
| the compiler | 41 s, 865 MiB | 116 s, 482 MiB |

Armature needs considerably less peak memory on those two builds, but it takes longer. The initial implementation compiled functions one at a time. Armature now has support for compiling independent functions in parallel and reusing compiled functions between builds. There are [tests for the output from those paths](https://github.com/ardax-corp/armature/actions/runs/52962755425/job/163979386318); the next useful measurement is how they behave on the same real projects.

The code that comes out matters just as much. Some of Coil's language operations are still slower than they should be, particularly in more demanding loops. Having control of the backend opens up more places to look for improvements. Those improvements still have to be made.

## What's left

Coil is still a young language. There aren't many people using it, which gives me room to try things like this and learn what works. There is also quite a lot of development still to come.

The compiler currently needs an existing Coil compiler to build it. I'd like to get to the point where it can compile the next generation of itself through Armature, and where that compiler can be used to build and run the tools written in Coil. More programs need to be tested on the actual operating systems and processors Coil supports. Build speed, the quality of the generated code, the debugger and the rest of the tooling all need further work.

It's nice to be at the point where Coil can be used to write its own code generator. I'll keep writing about how that goes, including the things that don't quite work yet.

The code and documentation are in the [Armature repository](https://github.com/ardax-corp/armature). The compiler integration is in Coil's [`feature/self-hosted` branch](https://github.com/ardax-corp/coil-lang/tree/feature/self-hosted).
