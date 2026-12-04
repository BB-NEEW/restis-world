# Architecture findings

Technical facts about the systems the training runs on that shape several features.

## claude.ai provides storage and sign-in only on claude.ai

When the page runs as a claude.ai artifact, it asks claude.ai for three services: shared storage, the signed-in person, and file downloads (`initCaps` in `js/app.js`). Where the page finds no claude.ai, it keeps progress in the browser, hides the feedback box and the Results link, and downloads the script through the browser instead. This is why [Progress](features/progress.md), [Feedback](features/feedback.md) and the [Results overview](features/results-overview.md) behave differently on and off claude.ai.

## The storage rules live on the artifact, not in this folder

Who may read and write the shared results and feedback is set by access rules stored with the claude.ai artifact (read 2026-12-04 from the artifact's rule listing). This folder holds no copy of those rules; [permissions.md](permissions.md) lists them.
