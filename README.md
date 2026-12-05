# Little Fun Park

เกมเรียนรู้สำหรับเด็กอายุ 4–12 ปี เล่นบน iPad ได้เหมือนแอป มีเสียงพูดภาษาอังกฤษ ไม่มีแพ้ ไม่มีโฆษณา และเล่นออฟไลน์ได้

Learning games for ages 4–12 with spoken English prompts, no ads and offline play. Install it on an iPad from Safari with Add to Home Screen.

## เล่นบน iPad

1. เปิด **https://nattayee.github.io/kids-game/** ใน Safari
2. แตะปุ่มแชร์ (สี่เหลี่ยมมีลูกศรชี้ขึ้น) แล้วเลือก **เพิ่มไปยังหน้าจอโฮม** (Add to Home Screen)
3. เปิดเกมจากไอคอน **Fun Park** บนหน้าจอโฮม เกมจะเปิดเต็มจอเหมือนแอป

การเปิดครั้งแรกต้องต่ออินเทอร์เน็ต ครั้งต่อไปเล่นได้แม้ไม่มีเน็ต

## เกมมีอะไรบ้าง

ตอนเปิดเกม เด็กจะเลือกอายุก่อน (4–12 ปี) แล้วเกมและความยากจะปรับตามอายุนั้น

| หมวด | เกม |
|---|---|
| 🧠 Brain Games | Matching, Copy the Tune, What Comes Next?, Balloons |
| 📚 Learn | Letters & Words, Math (6+), Jobs, Who Does It?, และ Counting, Colors & Shapes, Animal Sounds สำหรับเด็กเล็ก |
| 🤝 Feelings & Friends | Feelings, Kind Choices, Take Turns (เล่นกับคอมพิวเตอร์ เป็นทีม หรือกับเพื่อน) |
| 🏃 Move | Move With Me (ท่าสัตว์สำหรับเด็กเล็ก, ออกกำลังกายแบบเด็กตั้งแต่ 8 ขวบ), Freeze Dance, Robot Says, Kids Yoga |
| 🌙 Relax | Breathing, Painting (มีโหมดภาพสมมาตร), Star Sky |

ปุ่ม **For grown-ups** ที่หน้าหลักต้องตอบโจทย์บวกเลขก่อนเข้า ข้างในตั้งเวลาเล่นต่อวันได้ (10–60 นาที) ดูได้ว่าวันนี้ลูกขยับร่างกายไปกี่นาที และมีคำอธิบายว่าแต่ละหมวดฝึกทักษะอะไร

เกมหมวด **Move** ให้เด็กลุกขึ้นขยับตัวจริง ควรจัดพื้นที่ให้โล่งก่อนเล่น

## เปิดใช้ GitHub Pages (ทำครั้งเดียว)

1. ไปที่ **Settings → Pages** ของ repo นี้
2. ที่ **Build and deployment** เลือก Source: **Deploy from a branch**
3. เลือก Branch: **main** และโฟลเดอร์ **/ (root)** แล้วกด **Save**
4. รอประมาณ 1–2 นาที เว็บจะขึ้นที่ลิงก์ด้านบน

## อัปเดตเกม

1. แก้ไฟล์ `index.html`
2. ใน `sw.js` เปลี่ยนเลขเวอร์ชันใน `const CACHE = 'fun-park-v1'` เช่นเป็น `v2` เพื่อให้ iPad รู้ว่ามีเวอร์ชันใหม่
3. Push ขึ้น `main` แล้ว iPad จะได้เวอร์ชันใหม่ตอนเปิดเกมครั้งถัดไป

## ความเป็นส่วนตัว

- ไม่มีบัญชีผู้ใช้ ไม่มีโฆษณา ไม่มีระบบเก็บสถิติ
- ดาว ระดับความยาก และเวลาเล่นเก็บไว้ในเครื่องนั้นเท่านั้น ไม่ส่งไปที่ไหน
- ตอนเปิดครั้งแรก เกมโหลดฟอนต์ Mali และ Nunito จาก Google Fonts
- เสียงพูดใช้เสียงที่มีอยู่ในเครื่อง (Web Speech) ส่วนเสียงประกอบสร้างขึ้นในเครื่อง ไม่ได้โหลดไฟล์เสียงจากที่อื่น

## ไฟล์ใน repo

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` | ตัวเกมทั้งหมด (HTML, CSS, JavaScript ในไฟล์เดียว) |
| `manifest.webmanifest` | ชื่อ ไอคอน และสีของแอป สำหรับติดตั้งบนหน้าจอโฮม |
| `sw.js` | Service worker ที่ทำให้เล่นออฟไลน์ได้ |
| `icons/` | ไอคอนแอปขนาดต่าง ๆ |
| `.nojekyll` | บอก GitHub Pages ให้แสดงไฟล์ตามที่มี ไม่ต้องแปลงด้วย Jekyll |
