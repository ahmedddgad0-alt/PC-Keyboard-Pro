import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "../firebase-config.js";
const form=document.getElementById("contactForm");
if(form){
 const status=document.getElementById("formStatus"), button=document.getElementById("sendButton");
 const ar=document.documentElement.lang==="ar";
 const say=(message,ok=false)=>{status.textContent=message;status.className=`formStatus show ${ok?"ok":"err"}`;};
 const configured=firebaseConfig.apiKey!=="YOUR_FIREBASE_API_KEY"&&firebaseConfig.projectId!=="YOUR_PROJECT_ID";
 form.addEventListener("submit",async e=>{e.preventDefault();
  const data=new FormData(form), message=String(data.get("message")||"").trim();
  if(String(data.get("website")||"").trim()) return;
  if(message.length<2){say(ar?"من فضلك اكتب رسالة من حرفين على الأقل.":"Please enter a message of at least 2 characters.");return;}
  if(!configured){say(ar?"لم يتم إعداد Firebase بعد. أضف بيانات مشروعك في firebase-config.js.":"Firebase is not configured yet. Add your project settings to firebase-config.js.");return;}
  button.disabled=true;button.textContent=ar?"جاري الإرسال...":"Sending...";
  try{const app=initializeApp(firebaseConfig);const db=getFirestore(app);
   await addDoc(collection(db,"contactMessages"),{name:String(data.get("name")||"").trim().slice(0,80),email:String(data.get("email")||"").trim().slice(0,160),subject:String(data.get("subject")||"").trim().slice(0,120),message:message.slice(0,5000),language:document.documentElement.lang,createdAt:serverTimestamp(),status:"new"});
   form.reset();say(ar?"تم إرسال رسالتك بنجاح. شكراً لتواصلك!":"Your message was sent successfully. Thank you!",true);
  }catch(err){console.error(err);say(ar?"تعذر إرسال الرسالة. تحقق من إعداد Firebase وقواعد Firestore ثم حاول مجدداً.":"Could not send the message. Check Firebase setup and Firestore rules, then try again.");}
  finally{button.disabled=false;button.textContent=ar?"إرسال الرسالة":"Send message";}
 });
}
