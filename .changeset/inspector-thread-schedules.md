---
'@vercel/board': patch
---

The inspector keeps a thread's messages in reach however many schedules it has pending. Above the messages, the thread's facts (where it syncs, each pending schedule) now take at most a third of the screen and scroll on their own, and each schedule is one line, its whole text on hover. A thread with a dozen long schedules used to push its messages out of the panel, which didn't scroll.
