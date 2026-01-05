# **WHATEVER. (Archive v3.8)**

"I'm a loser, baby, so why don't you kill me?" — Beck (and this app's database logic)

A to-do list for the chronically unmotivated, the flannel-clad, and the legally jaded. This app helps you track your "Burdens" until you eventually "Sell Out" and complete them. Everything is stored in the cloud, because apparently, we can't even leave our apathies behind in the 90s.

## **🛠 Technical Specs (Boring stuff)**

This project was built with a complete lack of enthusiasm using:

* **React**: For the reactive bits.  
* **Firebase (Auth & Firestore)**: To save your junk so it survives a page refresh.  
* **Tailwind CSS**: For that high-contrast, low-effort grunge look.  
* **Lucide React**: For icons that are cooler than we are.

## **💾 Installation**

If you actually feel like running this locally, follow these steps. Or don't. It's your life.

1. **Install Dependencies**:  
   npm install firebase lucide-react

2. Firebase Setup:  
   You need to go to the Firebase Console and actually toggle some switches.  
   * **Authentication**: Enable the **Anonymous** provider under the "Sign-in method" tab. If you don't, the app will throw a "System Bummer" error.  
   * **Firestore**: Create a database.  
   * **Authorized Domains**: If you aren't running on localhost, add your domain to the settings.  
3. Environment Config:  
   The App.jsx already contains the config for project whatever-ef426. If you're using your own project, swap out the firebaseConfig object.  
4. **Run it**:  
   npm run dev

## **🙄 Features**

* **The Burdens**: A list of things you’re supposed to do but probably won’t.  
* **Sell-Out Archive**: Where tasks go once you’ve conformed to society’s expectations and finished them.  
* **Slacker Status**: A progress bar that judges your level of corporate compliance.  
* **Vibe Check**: Randomized cynical quotes to keep your ego in check.  
* **Tape Deck UI**: Change the "Mixtape" to swap the neon accent colors.

## **⚖️ License**

**Whatever.** Do what you want with the code. Just don't blame us if it makes you want to go buy a flannel shirt and listen to Sonic Youth on repeat.

*Built with localized indifference.*