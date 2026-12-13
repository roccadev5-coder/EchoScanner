# Correlated custom checks

These three read-only rules add evidence for review. They do not detect every cheat, prove intent, or replace manual review. Each finding is a **warning**, includes its script name through the host, and logs source records before emitting the result. Missing or inaccessible evidence does not become a detection.

| Script | Evidence required together | What the finding means |
| --- | --- | --- |
| `Correlated Execution Removal.js` | Catalog-flagged executable name in a risky location; full path shared by BAM and a Prefetch reference; corresponding Prefetch executable and run time within five minutes of BAM; later USN deletion within 24 hours of execution and the last seven days | Execution and later removal are corroborated. Deletion alone is not a cheat or concealment verdict. |
| `Correlated Private Game Thread.js` | Recognized game process; known module list; thread start outside those modules; matching committed/readable private writable-executable region; aim, ESP and bypass string families in the same process | Multiple indicators coexist with an unbacked thread. The string API is process-wide, so their location within that memory region is **not** established. |
| `Correlated Writable Module Thread.js` | Recognized game process; unsigned and untrusted module in a risky location; valid PE code section with execute/write flags; thread start inside that exact section and module; corresponding live writable-executable `MEM_IMAGE` region | A thread starts in writable executable code from an unsigned loaded image. Permitted mods, packers and runtimes can still explain it. |

No rule treats generic process names, Discord links, packing/VMProtect, unsigned files, or memory page permissions alone as proof of cheating. The third rule does not inspect cheat strings, which keeps it independent of the separate correlated string profiles. The private-thread rule is restricted to two game processes and uses the host's bounded memory reader.

Two old checks are superseded and retained as comment-only compatibility files: `Detect Generic External.js` no longer labels an `external` filename as a cheat, and `Executed And Deleted.js` no longer infers execution from Amcache presence or a matching basename. The former is replaced by StringScanner v2's correlated profiles and the two thread/module checks above; the latter by exact-path BAM + Prefetch + USN correlation. The other pre-existing custom rules are unchanged. Two regression fixtures ensure these retired heuristics do not emit findings.

Collection limits matter: Windows permissions can hide modules, memory, threads and registry records; disabled/missing Prefetch or journal rollover removes evidence. Exact path matching deliberately does not guess equivalence between drive-letter and NT device paths, or join solely by basename. The first rule reads the host's newest-first journal and checks each path's newest deletion once. Results are capped at eight per rule; matching loops also have explicit record/comparison limits. Hitting a limit can miss evidence and does not mean the device is clean.

The current custom API does not expose PE product/version fields or import function names. `events()` returns a localized message truncated to 1,200 characters, rather than structured EventData, so these rules do not infer Sysmon ProcessAccess or remote-thread relationships from partial message text. The private-memory rule cannot attribute string bytes to the thread's region. This is a co-occurrence check, not a reconstruction of an injection event.

Technical sources consulted:

- Microsoft documents that [USN journal records describe filesystem changes](https://learn.microsoft.com/en-us/windows/win32/fileio/change-journal-records) and old records can be removed. They are not execution records.
- Velociraptor's implementation documents [Prefetch execution history](https://docs.velociraptor.app/artifact_references/pages/windows.forensics.prefetch/) and [BAM executable paths and execution times](https://docs.velociraptor.app/artifact_references/pages/windows.forensics.bam/). This pack requires their agreement instead of treating Amcache presence as execution proof.
- Microsoft's [MEMORY_BASIC_INFORMATION documentation](https://learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-memory_basic_information) defines region size, protection and type; [VirtualQueryEx](https://learn.microsoft.com/en-us/windows/win32/api/memoryapi/nf-memoryapi-virtualqueryex) explains the limits of those observations, including copy-on-write images retaining `MEM_IMAGE` classification.
- Microsoft's [PE specification](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format) defines section RVAs and `IMAGE_SCN_CNT_CODE`, `IMAGE_SCN_MEM_EXECUTE`, and `IMAGE_SCN_MEM_WRITE`. The module rule also checks live protection, rather than assuming header flags describe current memory permissions.
- [Sysmon's event reference](https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon) describes ProcessAccess and CreateRemoteThread events. Neither event establishes malicious intent alone; this pack avoids unsupported event correlations.

Run the independent Jint/mock fixtures described in `../../EchoScanner.Customs.Tests/README.md` without starting a scanner. Live detection efficacy remains unmeasured by those fixtures.
