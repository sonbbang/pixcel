const https = require('https');
const fs = require('fs');
const path = require('path');

const ASSETS_DIR = path.join(__dirname, 'assets', 'monsters');

const URLS = [
  'https://cdn.aetherforgeai.com/assets/94e0eba3-563c-4eef-a5cf-64b0e172f419.png',
  'https://cdn.aetherforgeai.com/assets/ac835a7b-473a-43e5-9b9a-b6740677f432.png',
  'https://cdn.aetherforgeai.com/assets/7f24f133-e338-4eec-9b69-3261a548ffaf.png',
  'https://cdn.aetherforgeai.com/assets/435a780a-a8d8-4eab-8e26-8fa63b533ff3.png',
  'https://cdn.aetherforgeai.com/assets/81810cf5-106c-415b-9148-e9f0213bfa03.png',
  'https://cdn.aetherforgeai.com/assets/3e050786-ed4f-48a4-82bd-177a80edd9f7.png',
  'https://cdn.aetherforgeai.com/assets/4f41bcf8-2abb-4f37-96e6-2dc3729690e9.png',
  'https://cdn.aetherforgeai.com/assets/53a43074-d917-4e92-86f4-80aaec377292.png',
  'https://cdn.aetherforgeai.com/assets/3caf5cca-960c-074b-8987-57f745fe3ea2.png',
  'https://cdn.aetherforgeai.com/assets/a20f305b-bdea-4737-b998-b3cf0486a5a0.png',
  'https://cdn.aetherforgeai.com/assets/a8c825ac-afc5-4ae9-921c-05ad047b7f34.png',
  'https://cdn.aetherforgeai.com/assets/02800c50-aa40-4610-852a-d2b9e3bcc056.png',
  'https://cdn.aetherforgeai.com/assets/ca222e9b-5d98-424c-80b1-b65ee8ec7a50.png',
  'https://cdn.aetherforgeai.com/assets/1a04bd61-0e4b-4b7d-b174-3c5c5b78bf25.png',
  'https://cdn.aetherforgeai.com/assets/056d2090-fc61-410b-8ac1-4377cefc4222.png',
  'https://cdn.aetherforgeai.com/assets/4a52d066-33fc-44e4-9873-bd56501a68a5.png',
  'https://cdn.aetherforgeai.com/assets/63dbb03e-ff1d-4273-bd95-b78830ceabd2.png',
  'https://cdn.aetherforgeai.com/assets/e9ce35f9-a8fb-404b-ba90-b0203a7e4cad.png',
  'https://cdn.aetherforgeai.com/assets/c4ad1841-be2e-456f-85bc-188415ca9e7b.png',
  'https://cdn.aetherforgeai.com/assets/0e2be859-ad0e-4b8b-9485-a33ca752bcd8.png',
  'https://cdn.aetherforgeai.com/assets/7bbb7c2f-f287-45e8-bcf2-2da9333ffb56.png',
  'https://cdn.aetherforgeai.com/assets/0f2062a8-1e1b-4515-bd5b-f3e27ba484e3.png',
  'https://cdn.aetherforgeai.com/assets/1022cf15-4735-437d-acb8-cabbca821f05.png',
  'https://cdn.aetherforgeai.com/assets/1a9dd2a8-e869-4e3b-9ab4-dd62fb3dd846.png',
  'https://cdn.aetherforgeai.com/assets/dcf22e86-7c86-48ab-803b-e9d82842b856.png',
  'https://cdn.aetherforgeai.com/assets/c27e2cd2-c10b-4e71-98c8-485639bd68f9.png',
  'https://cdn.aetherforgeai.com/assets/4d29e2c3-548f-46e9-aa32-ffa7a5d94961.png',
  'https://cdn.aetherforgeai.com/assets/79ccd8a9-6567-4a02-8d08-23d6fc3100d5.png',
  'https://cdn.aetherforgeai.com/assets/40743b9d-6520-4e4d-9a06-5d5739df5f2e.png',
  'https://cdn.aetherforgeai.com/assets/835d3c8e-5429-4de0-94c1-770155ef11ab.png',
  'https://cdn.aetherforgeai.com/assets/0a8061da-ee8e-4571-b1c0-40f42070b9d8.png',
  'https://cdn.aetherforgeai.com/assets/4a62225c-7aa9-4580-813a-ce2dc16499ea.png',
  'https://cdn.aetherforgeai.com/assets/5795a761-bd53-4690-bdfe-a09dc256edd4.png',
  'https://cdn.aetherforgeai.com/assets/d1143760-df54-48e7-a67b-514b85b0086d.png',
  'https://cdn.aetherforgeai.com/assets/aeaf9b2c-0702-4a2a-a8bc-b12ed7952343.png',
  'https://cdn.aetherforgeai.com/assets/b2aab6f5-06cd-4ceb-997d-b5980055e9eb.png',
  'https://cdn.aetherforgeai.com/assets/4c7e4287-20b6-47b9-b441-2731d54bac04.png',
  'https://cdn.aetherforgeai.com/assets/7f9439f9-99ad-492a-bc5b-c7f560922f69.png',
  'https://cdn.aetherforgeai.com/assets/ba9c8be4-0bee-4b5b-b835-7027f250748e.png',
  'https://cdn.aetherforgeai.com/assets/7625604c-052e-4664-bfaa-1d91b7ac79b8.png',
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, { rejectUnauthorized: false }, res => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close();
        download(res.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        file.close();
        fs.unlink(dest, () => {});
        reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        return;
      }
      res.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', err => {
      file.close();
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function main() {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  console.log(`📁 저장 위치: ${ASSETS_DIR}\n`);

  let ok = 0, fail = 0;
  for (let i = 0; i < URLS.length; i++) {
    const url = URLS[i];
    const filename = `monster-${String(i + 1).padStart(2, '0')}.png`;
    const dest = path.join(ASSETS_DIR, filename);
    process.stdout.write(`[${i + 1}/${URLS.length}] ${filename} ... `);
    try {
      await download(url, dest);
      const size = fs.statSync(dest).size;
      console.log(`✅ ${(size / 1024).toFixed(1)}KB`);
      ok++;
    } catch (e) {
      console.log(`❌ ${e.message}`);
      fail++;
    }
  }

  console.log(`\n완료: ${ok}개 성공, ${fail}개 실패`);
}

main();
