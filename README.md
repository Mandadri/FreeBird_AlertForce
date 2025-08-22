# Freebird Mobile (React Native + Expo)

This is a React Native conversion of the original Vite/React web app.
It preserves routes and UI semantics using NativeWind (Tailwind for RN) and React Navigation.

## Run

1. Install deps
   ```bash
   npm i -g expo-cli
   npm i
   ```

2. Start
   ```bash
   npm run start
   ```

3. Press `a` for Android emulator or `i` for iOS simulator (macOS).

## Notes

- Icons via `lucide-react-native`.
- Tailwind classes supported via `nativewind`.
- Screens located in `src/screens` mirror original pages.




Freebird – Offline Communication App

Motto: “When the Internet dies, Freebird flies.”

📌 Overview

Freebird is a real-time offline communication app designed to work even when internet and power are unavailable. It uses Bluetooth Low Energy (BLE) and mesh networking to allow people to stay connected during emergencies, disasters, or in low-connectivity areas.

Our goal is to create a lifesaving tool that works when traditional networks fail. Freebird allows users to:

Send private or group messages without internet.

Broadcast emergency alerts to nearby users.

Ensure women’s safety through quick SOS triggers.

Share essential files/images offline.

🚀 Current Status

We have successfully built the frontend prototype of Freebird, demonstrating the user flows, UI/UX, and app experience.

✅ Smooth navigation across all core modules.

✅ Realistic chat & alert interfaces.

✅ Complete design of public & private communication features.

⚠ While the backend BLE mesh implementation faced heavy technical challenges (due to device-level restrictions and environment issues), we are showcasing the prototype version to illustrate the concept, usability, and real-world potential.

This prototype is enough to simulate how Freebird will function once the backend integration is finalized.

🛠 Tech Stack

Frontend: React Native, Expo, TailwindCSS, ShadCN UI

Prototype Features: Local navigation, mock chats, UI for emergency alerts & private pairing

Planned Backend: BLE Mesh Networking (GoTenna-style), End-to-End Encryption, Local Storage

🤖 Our Use of AI

We believe in responsible AI usage. Instead of letting AI build the whole project, we used it only for:

Debugging technical errors during React Native setup.

Speeding up UI/UX adjustments for consistency.

Improving code readability and documentation.

This helped us save time on repetitive fixes while keeping the core logic, design, and vision completely our own.

By being honest and transparent, we want to show that AI is a helpful assistant, not a replacement for human creativity in our project.

🎯 Why Freebird?

🌐 Works without internet in emergencies (natural disasters, network shutdowns, power cuts).

🆘 Helps in women’s safety – quick SOS alerts even when there’s no signal.

📡 Provides community communication during events, festivals, or remote locations.

🔒 Prioritizes privacy & security through planned encrypted offline communication.

📷 Prototype Screens :-



![alt text](<WhatsApp Image 2025-08-23 at 05.11.29_3a9b5e87-2.jpg>)




![alt text](<WhatsApp Image 2025-08-23 at 05.10.53_e4394d57-1.jpg>)




🌟 Future Plans

Complete BLE Mesh backend integration.

Add file & image sharing in offline mode.

Build lightweight encryption for private chats.

Optimize battery usage for long-term offline communication.

🙌 Conclusion

Freebird is more than just a chat app — it is a safety and survival tool.
Even though the backend integration is still in progress, our prototype clearly demonstrates the vision and potential impact.

We used AI responsibly only to support development and debugging, while the core design and concept remain fully human-driven.

✨ Thank you for reviewing our project!