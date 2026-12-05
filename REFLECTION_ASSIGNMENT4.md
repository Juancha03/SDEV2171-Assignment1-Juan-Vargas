## Reflection Prompt

Include a short reflection addressing the following questions.

> **All reflection questions must be answered** to be eligible for full marks.

> Each response should be approximately **2 to 4 sentences** and should reference specific parts of your project where appropriate.

> **Honest reflections** about challenges, mistakes, or confusion are encouraged and **will not negatively impact your grade**.

1. Which hardware feature did you implement and why do you think it is useful in a sleep-tracking application?
2. Identify one area where your implementation could be optimized or refactored.
3. Explain how your implementation balances usability, simplicity, and technical limitations.
4. Discuss one limitation or weakness of your hardware feature and how it could affect user trust or accuracy.
5. Explain how your application handles permissions and hardware-related errors. What happens if permission is denied or the hardware feature is unavailable?
6. Choose one commit from your Git history that represents meaningful progress in this assignment. Include the commit message and explain what was implemented in that commit.

***ENTER YOUR RESPONSE TO THE REFLECTION PROMPT HERE***



Assignment 4 Reflection

1. Hardware Feature

For this assignment, I implemented the camera using Expo Camera. I chose this feature because it allows users to take pictures of their sleeping environment and document conditions such as lighting and room setup. This provides additional context alongside their sleep logs and helps users identify environmental factors that could affect their sleep.

2. Optimization and Refactoring

One area I could improve is the sleep-environment.tsx file by separating the camera functionality and permission handling into reusable components or a custom hook. Currently, most of the camera logic is handled within one screen. Separating these responsibilities would make the code easier to maintain, test, and expand in the future.

3. Usability, Simplicity, and Technical Limitations

I kept the camera feature simple by adding a dedicated button to the home screen. Users can grant permission, take a picture, preview it, and retake it without going through unnecessary steps. I also decided not to upload the images to the backend, which reduces complexity and helps protect user privacy.

4. Limitations and User Trust

One limitation is that a single photograph cannot accurately determine someone's sleep quality or monitor changes throughout the night. During testing, I also encountered a black camera image on the Android emulator, which showed me that hardware behavior can vary depending on the testing environment. To avoid misleading users, the application explains that the photograph provides additional context rather than measuring sleep quality or diagnosing sleep problems.

5. Permissions and Hardware Errors

I used useCameraPermissions from Expo Camera to check and request camera access before displaying the camera. If permission is denied, the application explains why access is required and allows the user to request permission again when possible. If permission is permanently denied, the user is directed to their device settings. I also implemented error handling for camera initialization and unsuccessful photo captures to provide feedback instead of leaving the user without an explanation.

6. Meaningful Git Commit

Commit: d3e545d

Commit message: Implement sleep environment camera and permission handling

This commit represents meaningful progress because it introduced the main hardware functionality required for Assignment 4. I implemented the camera screen, permission handling, photo capture, image preview, retake functionality, and error messages. This commit established the main functionality before I integrated the camera button into the home screen.