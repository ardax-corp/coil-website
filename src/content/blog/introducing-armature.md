---
title: "Introducing Armature: a native backend written in Coil"
description: "How Armature came about, why we want to replace Cranelift, and what the compiler written in Coil can already do with its new backend."
date: 2026-12-31
---

# Introducing Armature: a native backend written in Coil

When I [started Coil](/blog/how-coil-got-here), I was interested in how an interpreter worked. There wasn't much more to it than that. The first attempts were in C, and the one that stuck was in Rust. Eventually that turned into a language, a compiler and a bytecode VM.

At the beginning of December we [got rid of the VM](/blog/native-code-and-three-weeks-of-features). That was made possible by Cranelift, which gave us native code without having to write a code generator ourselves. Since then, much of what went into a Coil program has changed. Its runtime is now written in Coil, and there is a separate effort to write the compiler itself in Coil.

[Armature](https://github.com/ardax-corp/armature) is the next part of that work. It is a native code generator written in Coil, intended to eventually replace Cranelift as Coil's backend.

## Why bother?

Cranelift has served Coil well. It let us get something running on different machines early on and spend time on the language instead of on instruction encodings and register allocation. Writing a backend of our own is a decision to take on a lot of work that its developers have already done for us.

The more we worked on the native compiler, though, the more we found ourselves working around parts of the backend. For example, Coil keeps a pointer to its runtime context in `r15` on x86-64 and `x21` on AArch64. Stock Cranelift copies that register to a temporary on each read. We [patched Cranelift](https://github.com/ardax-corp/coil-lang/blob/main/docs/internals/native.md) so the stack check and the check after a call can read from it directly. It is a fairly small change, but it illustrates the kind of control we want over the native path.

There are other examples in our work on memory, function calls and vector operations. Coil's compiler often already knows things about a value that would be useful to a code generator. We'd like to be able to make use of what it knows without having to maintain extra machinery to express it through another backend.

With Armature, we have control of the instructions we emit, the registers we allocate and the way we lay out a function. When we change something in the compiler and want to see what it means for the generated code, we can work on both pieces.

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

The runtime is compiled through that path too. We still call the operating system and C libraries through their native interfaces.

## Writing it in Coil

A lot of Coil's development comes from trying to write useful tools in the language. We have [spool](https://github.com/ardax-corp/spool), our package manager, and [wire](https://github.com/ardax-corp/wire), our build tool. Armature is a different kind of program to put through the compiler.

It spends its time walking graphs, moving things into registers, writing bytes into buffers and reading back binary data. Quite a few of the things we wanted Coil to be good at turn up in a code generator. If one of them is awkward to write, or needlessly expensive, we have an actual use case to work from.

We also want Armature to be usable without Coil's frontend. It accepts a typed representation of functions, including calls to C, and can emit ELF, Mach-O and COFF objects. Another frontend should be able to supply its own functions without needing to know about the syntax of Coil.

## Where it stands

The first pieces are already running together. On the `feature/self-hosted` branch, the [compiler written in Coil can now take its own MIR through Armature](https://github.com/ardax-corp/coil-lang/pull/3906) and produce an executable on x86-64 Linux. [`coil run`](https://github.com/ardax-corp/coil-lang/pull/3908) can compile and run a program in memory, without going through an object file and a linker. [`coil test`](https://github.com/ardax-corp/coil-lang/pull/3909) can use that path as well.

The initial ahead-of-time comparison reported 2,767 optimized programs from the test and example corpus producing the same results with Armature and Cranelift. The new Linux test runner got 8,282 of 8,323 results right. There are still 38 compile-fail differences, two known tuple-identity differences and one missing generated contract test.

We have code generation for AArch64 and RV64 Linux, x86-64 Windows, and both Intel and Apple silicon Macs. The compiler's cross-target checks have run Linux programs under QEMU and Windows programs under Wine; the macOS checks have linked programs but not yet run them. The in-memory compiler is currently at x86-64 Linux. These are development results, and what is in the feature branch is not yet what ships with Coil.

## The cost of compiling

One interesting result from the early work is how much memory the compiler uses. From the [December 31 development measurements](https://github.com/ardax-corp/coil-lang/pull/3908), with optimized packages and the compiled runtime kept between builds:

| Program | Coil + Cranelift | Coil + Armature |
| --- | --- | --- |
| wire | 5.1 s, 346 MiB | 10.5 s, 163 MiB |
| the compiler | 41 s, 865 MiB | 116 s, 482 MiB |

Armature needs considerably less peak memory on those two builds, but it takes longer. The initial implementation compiled functions one at a time. We are working on compiling independent functions in parallel and reusing compiled functions between builds. We already have [tests for the output from those paths](https://github.com/ardax-corp/armature/actions/runs/52962755425/job/163979386318); the next useful measurement is how they behave on the same real projects.

The code that comes out matters just as much. Some of Coil's language operations are still slower than they should be, particularly in more demanding loops. Having control of the backend gives us another place to look for improvements, but the improvements themselves still have to be made.

## What's left

Coil is still a young language. There aren't many people using it, and that gives us some room to try things like this while we learn what works. There is also quite a lot of development still to come.

The compiler currently needs an existing Coil compiler to build it. We want to get to the point where it can compile the next generation of itself through Armature, and where that compiler can be used to build and run our own tools. We need to run more programs on the actual operating systems and processors we support, work on build speed and the quality of the generated code, and finish the debugger and the rest of the tooling.

It's nice to be at the point where we can attempt to write the language's code generator in the language itself. We'll keep writing about how that goes, including the things that don't quite work yet.

The code and documentation are in the [Armature repository](https://github.com/ardax-corp/armature). The compiler integration is in Coil's [`feature/self-hosted` branch](https://github.com/ardax-corp/coil-lang/tree/feature/self-hosted).
