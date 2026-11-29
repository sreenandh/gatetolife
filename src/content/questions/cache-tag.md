---
title: 'Take a 32-bit address apart'
subject: Computer Organization
topic: Cache memory
difficulty: Foundation
type: MCQ
date: '2026-11-26'
source: 'Supplied English model paper · unofficial practice set'
sourceNumber: 4
prompt: 'A 4-way set-associative cache has a capacity of 64 KB and a block size of 64 bytes. If the main memory address is 32 bits, how many bits are in the tag field?'
hint: 'Find blocks, then sets. The index selects a set, not an individual cache block.'
answer: C
takeaway: 'Tag bits = address bits − set-index bits − block-offset bits. Divide the number of blocks by associativity before finding the index width.'
options:
  - id: A
    text: '16 bits'
    explanation: 'This results from using 10 index bits for all 1024 blocks, as in a direct-mapped cache. A 4-way cache has only 256 sets.'
  - id: B
    text: '17 bits'
    explanation: 'This would correspond to 512 sets, or a 2-way cache of this capacity and block size.'
  - id: C
    text: '18 bits'
    explanation: 'Correct. There are 6 offset bits, 8 set-index bits, and $32-6-8=18$ tag bits.'
  - id: D
    text: '20 bits'
    explanation: 'This leaves only 6 set-index bits after the 6 offset bits, implying 64 sets. That does not match this cache’s 256 sets.'
---

## State the memory convention

Use byte-addressable memory and the usual binary cache convention: **64 KB means $64\times1024$ bytes** of data capacity, excluding tag and control storage.

## Work from the offset upward

1. **Block offset:** a block holds 64 bytes, so selecting a byte requires $\log_2 64=6$ bits.
2. **Cache blocks:** $65536/64=1024$ blocks.
3. **Sets:** four blocks per set means $1024/4=256$ sets.
4. **Set index:** selecting one of 256 sets requires $\log_2 256=8$ bits.
5. **Tag:** the remaining address bits identify which memory block occupies a way in that set.

$$\text{Tag}=32-8-6=\boxed{18\text{ bits}}.$$

|             Tag             |        Set index        |       Byte offset       |
| :-------------------------: | :---------------------: | :---------------------: |
|         **18 bits**         |       **8 bits**        |       **6 bits**        |
| Identifies the memory block | Chooses one of 256 sets | Chooses one of 64 bytes |

## Avoid the tempting shortcut

Do not subtract separate “way bits.” The index locates a set; the cache compares the tag against the tags in **all four ways** of that set. The address does not directly encode which way holds the block.
