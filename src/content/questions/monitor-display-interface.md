---
title: 'Connect a monitor to a graphics output'
subject: Computer Organization
topic: Display and expansion interfaces
difficulty: Foundation
type: MCQ
date: '2026-12-04'
source: 'Supplied GATE CSE revision notes · 3–4 Dec 2026 · question 04 · prompt and choices corrected'
sourceNumber: 47
prompt: 'Which of these interfaces commonly carries a video signal directly from a desktop graphics output to an external monitor?'
hint: 'Identify the external display connection, as opposed to a bus inside the computer.'
answer: B
takeaway: 'A graphics card can connect internally over PCIe and send video to the monitor externally over HDMI or DisplayPort.'
options:
  - id: A
    text: 'PCI Express (PCIe)'
    explanation: 'PCIe connects internal devices such as a graphics card. It does not describe the monitor cable in this example.'
  - id: B
    text: 'HDMI'
    explanation: 'Correct. HDMI carries digital video and can also carry audio to a display.'
  - id: C
    text: 'Main memory bus'
    explanation: 'This carries traffic to and from the system memory, rather than the display.'
  - id: D
    text: 'SCSI'
    explanation: 'SCSI is associated with storage and other peripherals. It is not a standard monitor video interface.'
---

In a typical desktop with a dedicated graphics card, the card sits in a PCIe slot and sends the display signal through an output such as HDMI or DisplayPort. The original item keyed SCSI, which is misleading for a direct monitor connection. This version asks about the physical display link and includes HDMI as an option. See [Dell's monitor connection guide](https://www.dell.com/support/kbdoc/en-kg/000132424/how-to-connect-a-monitor-to-a-pc?lang=en).

## GATE trick

Trace the two connections separately. The motherboard can connect to the card over PCIe, and the card can connect to the monitor over HDMI or DisplayPort.
