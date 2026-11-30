---
title: 'When peripherals keep their own pace'
revision: 1
subject: Computer Organization
topic: Data transfer
difficulty: Foundation
type: MCQ
date: '2026-11-30'
source: 'Supplied GATE CSE 2027 revision notes · source question 06 · unofficial practice material'
sourceNumber: 16
prompt: 'Asynchronous mode of transmission is suitable for systems with multiple peripheral devices.'
hint: 'Different peripherals may be ready at different times. Does asynchronous transfer need one shared clock?'
answer: A
takeaway: 'Asynchronous transfer uses readiness or handshaking instead of assuming every device follows one shared clock.'
options:
  - id: A
    text: 'True'
    explanation: 'Correct. Asynchronous transfers can coordinate devices with different speeds through control signals or handshaking.'
  - id: B
    text: 'False'
    explanation: 'This would be true only if asynchronous transfer required every device to share the same timing, which it does not.'
---

## Different devices, different speeds

A keyboard, mouse, disk controller, and printer do not necessarily become ready at the same time.

In **synchronous** transfer, components rely on common clock timing. In **asynchronous** transfer, the sender and receiver use readiness signals or handshaking instead. That makes asynchronous transfer useful when peripherals operate at different speeds.

So the statement is **true**, and **A is correct**.

