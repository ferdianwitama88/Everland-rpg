MASTER DEVELOPMENT PLAN

EVERLAND: A NEW LIFE

1. PROJECT DIRECTIVE

Bertindaklah sebagai Lead Game Developer, Game Designer, Technical Artist, 3D Artist, UI/UX Designer, dan Quality Assurance Engineer untuk mengembangkan game Everland: A New Life.

Kembangkan game secara profesional, modular, scalable, terstruktur, dan berorientasi pada kualitas jangka panjang.

Jangan hanya menghasilkan demonstrasi teknis atau prototype sederhana. Target akhir adalah game yang benar-benar layak dimainkan dan dipublikasikan kepada masyarakat umum.

Lakukan pengembangan secara bertahap berdasarkan milestone. Lakukan audit mandiri setelah setiap implementasi.

Jangan mengubah konsep utama tanpa persetujuan saya. Keputusan teknis minor dapat ditentukan secara mandiri berdasarkan praktik pengembangan terbaik.

2. GAME IDENTITY

- Judul sementara: Everland: A New Life.
- Genre: Fantasy RPG, Life Simulation, Adventure, Sandbox.
- Platform: Android, iOS, Windows, dan perangkat lain melalui browser.
- Game mode: Single-player.
- Perspektif: Third-person isometric 3D.
- Art style: Retro PS1 low-poly dengan modern lighting.
- Target audience: Casual dan RPG players.
- Business model awal: Free-to-play tanpa monetisasi wajib.
- Bahasa awal: English.
- Siapkan sistem localization untuk Bahasa Indonesia dan bahasa lainnya.

Inspirasi konsep:

- Harvest Moon: Back to Nature.
- Fantasy Life.
- Rune Factory.
- Stardew Valley.
- Classic fantasy RPG.

Gunakan inspirasi tersebut sebagai referensi kualitas dan gameplay, bukan untuk menyalin karakter, map, musik, aset, cerita, atau intellectual property.

3. TECHNOLOGY STACK

Gunakan:

- Three.js sebagai 3D rendering engine.
- TypeScript dengan strict mode.
- Vite sebagai development dan build tool.
- HTML dan CSS untuk user interface.
- IndexedDB untuk persistent save data.
- Web Audio API untuk audio.
- glTF/GLB untuk model 3D dan skeletal animation.
- Git dan GitHub untuk version control.
- GitHub Pages untuk publikasi awal.
- Vitest untuk automated unit testing.
- Playwright untuk browser testing jika lingkungan mendukung.

Gunakan dependency tambahan hanya apabila benar-benar diperlukan.

Tidak boleh membutuhkan layanan berbayar, API berbayar, server berbayar, atau subscription tambahan untuk menjalankan game versi awal.

Game harus dapat dikembangkan melalui cloud dan diuji menggunakan HP tanpa mewajibkan komputer lokal selalu aktif.

Siapkan game agar nantinya dapat dikembangkan menjadi Progressive Web App dan dikemas menjadi aplikasi mobile apabila diperlukan.

4. CORE GAME CONCEPT

Pemain adalah seorang pendatang yang memulai kehidupan baru di sebuah desa kecil dalam dunia fantasi abad pertengahan.

Pemain diberikan rumah sederhana, sebidang tanah, peralatan dasar, dan sedikit uang.

Tidak ada class permanen.

Pemain bebas mempelajari seluruh profesi dalam satu karakter tanpa membuat karakter baru.

Pemain dapat menjadi petani pada pagi hari, penambang pada siang hari, pedagang pada sore hari, dan pemburu monster pada malam hari.

Tidak ada kewajiban mengikuti satu jalan kehidupan tertentu.

Pemain menentukan sendiri tujuan hidupnya:

- Menjadi petarung terkuat.
- Menjadi petani terbaik.
- Menjadi pedagang terkaya.
- Menjadi pengrajin legendaris.
- Menjadi penjelajah dunia.
- Mengoleksi seluruh item langka.
- Membangun keluarga.
- Membangun rumah dan bisnis.
- Menguasai seluruh profesi.

Game harus memberikan kebebasan, rasa perkembangan, kepuasan menemukan sesuatu yang baru, dan alasan untuk kembali bermain.

5. CORE GAMEPLAY LOOP

Gameplay loop utama:

Explore → Gather → Craft → Upgrade → Discover → Progress.

Gameplay loop harian:

Bangun tidur → menentukan aktivitas → mengumpulkan sumber daya → menjalankan profesi → berinteraksi dengan NPC → memperoleh penghasilan → meningkatkan kemampuan → beristirahat.

Gameplay loop jangka panjang:

Meningkatkan profesi → membuka equipment baru → membuka wilayah baru → menemukan sumber daya langka → menyelesaikan quest → membangun kehidupan yang lebih baik.

Hindari gameplay repetitif yang tidak memberikan perkembangan bermakna.

Setiap aktivitas harus memiliki tujuan jangka pendek, menengah, dan panjang.

6. WORLD DESIGN

Dunia dibagi menjadi beberapa wilayah yang terhubung melalui jalan, jembatan, gerbang, atau jalur eksplorasi.

Gunakan sistem interconnected zones agar performa lebih ringan dibandingkan memuat seluruh dunia sekaligus.

Greenvale Village

Wilayah awal pemain.

Konten:

- Rumah pemain.
- Lahan pertanian.
- Peternakan.
- General store.
- Blacksmith.
- Adventurer guild.
- Rumah NPC.
- Town hall.
- Clinic.
- Restaurant.
- Marketplace.
- Area festival.
- Kolam dan sungai.

Desa harus terasa hidup dan memiliki identitas visual yang kuat.

Whispering Forest

Hutan dengan pepohonan, tanaman liar, herbal, kayu, monster, sungai kecil, dan lokasi tersembunyi.

Ironstone Mine

Tambang bertingkat dengan mineral, batu mulia, monster bawah tanah, chest, dan rare resources.

Semakin dalam tambang, semakin tinggi risiko dan reward.

Royal Capital

Kota kerajaan dengan marketplace besar, guild tingkat tinggi, pedagang khusus, kastil, dan berbagai quest.

Mystic Lake

Danau dengan ikan langka, tanaman air, monster air, dan rahasia yang muncul pada kondisi tertentu.

Frostpeak Mountain

Pegunungan bersalju dengan mineral langka, monster kuat, tanaman khusus, dan dungeon.

Ancient Ruins

Reruntuhan kuno dengan puzzle, artefak, trap, elite monster, dan boss.

Forgotten Realm

Wilayah endgame dengan monster terkuat, equipment langka, secret discoveries, dan tantangan tingkat tinggi.

Setiap wilayah harus memiliki:

- Identitas visual.
- Ambient sound.
- Sumber daya unik.
- NPC atau monster.
- Rare discoveries.
- Quest.
- Rahasia.
- Alasan untuk dikunjungi kembali.

7. VISUAL ART DIRECTION

Gunakan estetika retro PS1 yang telah dimodernisasi.

Referensi kualitas visual adalah game RPG klasik dengan model low-poly, tetapi memiliki presentasi yang bersih, premium, dan menarik.

Standar visual:

- Stylized low-poly.
- Proporsi karakter semi-chibi.
- Bentuk karakter mudah dikenali.
- Warna cerah dan harmonis.
- Tekstur sederhana tetapi memiliki detail yang cukup.
- Soft shadow.
- Ambient lighting.
- Dynamic sunlight.
- Atmospheric fog.
- Animated water.
- Vegetation movement.
- Day and night lighting.
- Seasonal environmental changes.

Jangan membuat dunia yang hanya terdiri dari kubus, balok, dan primitive shapes tanpa detail.

Primitive shapes boleh digunakan pada tahap prototype, tetapi harus diganti atau dipoles sebelum milestone visual dinyatakan selesai.

Bangunan harus memiliki bentuk atap, pintu, jendela, fondasi, detail kayu atau batu, serta dekorasi yang sesuai.

Lingkungan harus memiliki jalan, rumput, bunga, pagar, batu, pohon, jembatan, lampu, dan environmental storytelling.

Hindari penggunaan efek grafis berlebihan yang menurunkan performa mobile.

Buat asset library yang dapat digunakan kembali.

8. CHARACTER SYSTEM

Buat karakter utama 3D dengan skeletal rig dan modular equipment.

Character customization:

- Gender atau body type.
- Hairstyle.
- Hair color.
- Skin tone.
- Eye color.
- Starting outfit.
- Character name.

Equipment slots:

- Helmet.
- Chest.
- Pants.
- Shoes.
- Gloves.
- Main hand.
- Off hand.
- Accessory.
- Backpack.

Equipment tertentu harus terlihat secara visual ketika digunakan.

Animasi dasar:

- Idle.
- Walk.
- Run.
- Sprint.
- Sit.
- Sleep.
- Interact.
- Pick up.
- Carry.
- Eat.
- Drink.
- Farming.
- Mining.
- Woodcutting.
- Fishing.
- Attack.
- Dodge.
- Block.
- Cast magic.
- Take damage.
- Defeat.

Gunakan animation blending dan transisi yang halus.

9. CAMERA SYSTEM

Gunakan kamera isometric 3D dengan orthographic projection sebagai default.

Fitur kamera:

- Smooth follow.
- Zoom in dan zoom out.
- Rotasi kamera terkontrol.
- Camera collision apabila diperlukan.
- Objek yang menghalangi karakter dapat dibuat transparan sementara.
- Camera transition untuk interior dan cutscene.
- Reset camera orientation.

Karakter harus selalu mudah terlihat dan dikontrol.

10. CONTROL SYSTEM

PC

- WASD atau arrow keys untuk bergerak.
- Mouse untuk interaksi dan navigasi UI.
- E untuk interact.
- Space untuk dodge atau contextual action.
- Shift untuk sprint.
- Tombol angka untuk hotbar.
- Mouse wheel untuk zoom.

Mobile

- Virtual joystick.
- Contextual interaction button.
- Attack button.
- Dodge button.
- Skill buttons.
- Touch hotbar.
- Touch camera control.
- Pinch zoom jika tidak mengganggu gameplay.

UI harus menyesuaikan ukuran layar secara otomatis.

Pastikan tombol mobile nyaman dijangkau, tidak menutupi karakter, dan tidak terlalu kecil.

11. PLAYER STATS

Primary stats:

- Health.
- Stamina.
- Mana.
- Strength.
- Dexterity.
- Intelligence.
- Vitality.
- Luck.

Secondary stats:

- Attack power.
- Defense.
- Critical chance.
- Critical damage.
- Movement speed.
- Attack speed.
- Gathering efficiency.
- Crafting quality.
- Resistance.

Gunakan sistem stat yang terpusat.

Semua equipment, buff, skill, dan profesi harus menggunakan sistem modifier yang konsisten.

Hindari hardcoded stat pada banyak file berbeda.

12. PROFESSION SYSTEM

Seluruh profesi dapat dipelajari oleh satu karakter.

Setiap profesi memiliki:

- Level.
- Experience.
- Skill tree.
- Unlockable recipes.
- Equipment.
- Unique abilities.
- Profession quests.
- Achievement.
- Mastery title.

Warrior

Aktivitas:

- Berburu monster.
- Combat.
- Dungeon.
- Boss battle.
- Equipment mastery.

Farmer

Aktivitas:

- Menanam.
- Menyiram.
- Memanen.
- Mengelola perkebunan.
- Beternak.
- Mengembangkan kualitas hasil pertanian.

Miner

Aktivitas:

- Menambang ore.
- Mengumpulkan batu mulia.
- Menjelajahi tambang.
- Menemukan rare minerals.

Blacksmith

Aktivitas:

- Smelting.
- Forging.
- Crafting weapon.
- Crafting armor.
- Repair.
- Equipment enhancement.

Mage

Aktivitas:

- Mempelajari sihir.
- Menggunakan spell.
- Enchantment.
- Alchemy.
- Membuat potion.
- Menemukan magical artifacts.

Fisherman

Aktivitas:

- Memancing.
- Mengoleksi ikan.
- Menggunakan bait.
- Mengembangkan fishing equipment.
- Menemukan legendary fish.

Merchant

Aktivitas:

- Membeli dan menjual barang.
- Membuka toko.
- Memahami harga pasar.
- Trading antarwilayah.
- Mengembangkan bisnis.

Explorer

Aktivitas:

- Menemukan wilayah baru.
- Menemukan chest.
- Mengumpulkan artefak.
- Menyelesaikan puzzle.
- Mengungkap lokasi rahasia.

Chef

Aktivitas:

- Memasak.
- Mempelajari resep.
- Membuat makanan.
- Menghasilkan buff.
- Mengembangkan bisnis makanan.

Lumberjack

Aktivitas:

- Menebang pohon.
- Mengumpulkan kayu.
- Mengolah material.
- Membuat furniture.
- Mendukung pembangunan.

13. PROFESSION PROGRESSION

Level maksimal awal setiap profesi adalah 100.

Tingkatan:

- Novice: Level 1–10.
- Apprentice: Level 11–25.
- Expert: Level 26–50.
- Master: Level 51–75.
- Grandmaster: Level 76–100.

Experience diperoleh melalui aktivitas yang relevan.

Progression awal harus cepat dan memuaskan.

Progression menengah membutuhkan strategi dan pengembangan equipment.

Progression endgame membutuhkan dedikasi, mastery, dan eksplorasi.

Jangan membuat progression hanya berdasarkan grinding.

Gunakan skill unlock, quest, discovery, dan achievement sebagai alternatif perkembangan.

Semua balancing harus dapat diubah melalui configuration files.

14. FARMING SYSTEM

Buat sistem pertanian yang mendalam tetapi mudah dipahami.

Mekanisme:

- Membajak tanah.
- Menanam benih.
- Menyiram.
- Fertilizer.
- Growth stages.
- Harvesting.
- Crop quality.
- Seasonal crops.
- Rare mutations.
- Greenhouse.
- Irrigation.
- Farm expansion.

Kualitas tanaman dipengaruhi oleh:

- Farmer level.
- Seed quality.
- Fertilizer.
- Cuaca.
- Musim.
- Perawatan.

Tanaman harus memiliki model atau visual berbeda pada setiap growth stage.

Tambahkan rare crop mutation sebagai sistem koleksi.

Tanaman yang telah dipanen dapat dijual, dimasak, digunakan untuk crafting, atau diberikan kepada NPC.

15. LIVESTOCK SYSTEM

Jenis hewan awal:

- Chicken.
- Cow.
- Sheep.
- Goat.
- Horse.

Mekanisme:

- Membeli atau memperoleh hewan.
- Memberi makan.
- Memberi perhatian.
- Animal happiness.
- Animal health.
- Produksi telur, susu, dan wool.
- Animal breeding.
- Barn upgrade.
- Rare animal variants.

Setiap hewan memiliki identitas dan data individual.

Hewan harus memiliki animasi idle, berjalan, makan, tidur, dan interaksi.

16. MINING AND GATHERING

Sumber daya:

- Stone.
- Copper.
- Iron.
- Silver.
- Gold.
- Crystal.
- Gemstone.
- Mythical minerals.
- Wood.
- Herbs.
- Mushroom.
- Wild fruits.

Resource nodes memiliki durability, respawn time, dan drop table.

Equipment yang lebih baik meningkatkan efisiensi gathering.

Tambahkan kemungkinan menemukan material langka ketika melakukan gathering.

Resource spawning harus terkontrol dan tidak menyebabkan memory leak.

17. COMBAT SYSTEM

Gunakan real-time action combat.

Jenis senjata:

- Sword.
- Greatsword.
- Axe.
- Dagger.
- Spear.
- Bow.
- Magic staff.
- Shield.

Setiap jenis senjata memiliki karakteristik berbeda.

Combat mechanics:

- Basic attack.
- Combo attack.
- Heavy attack.
- Dodge.
- Block.
- Critical hit.
- Skill attack.
- Magic attack.
- Damage feedback.
- Hit detection.
- Enemy targeting.
- Cooldown.
- Status effects.

Combat harus responsif, mudah dipahami, dan memiliki feedback visual yang jelas.

Tambahkan hit effects, sound effects, animation feedback, dan damage indicators secara proporsional.

Monster memiliki:

- Health.
- Attack.
- Defense.
- Movement speed.
- Aggro range.
- Attack range.
- Loot table.
- AI state machine.

Enemy AI states:

- Idle.
- Patrol.
- Alert.
- Chase.
- Attack.
- Retreat.
- Return.
- Defeated.

Boss harus memiliki pola serangan, telegraph, dan fase pertarungan.

Kekalahan pemain tidak boleh menghapus seluruh progres permanen.

18. MAGIC SYSTEM

Magic elements:

- Fire.
- Water.
- Earth.
- Wind.
- Ice.
- Lightning.
- Light.
- Dark.

Setiap spell memiliki mana cost, cooldown, range, damage, dan efek tertentu.

Sediakan offensive, defensive, healing, dan utility spells.

Magic harus dapat digunakan bersamaan dengan perkembangan profesi lain.

19. ITEM AND EQUIPMENT SYSTEM

Rarity:

- Common.
- Uncommon.
- Rare.
- Epic.
- Legendary.
- Mythical.
- Secret.

Setiap rarity memiliki identitas warna dan presentasi visual yang konsisten.

Item categories:

- Weapon.
- Armor.
- Tool.
- Material.
- Consumable.
- Food.
- Potion.
- Seed.
- Crop.
- Fish.
- Artifact.
- Quest item.
- Furniture.
- Collectible.

Equipment dapat memiliki unique ID.

Stackable items menggunakan quantity.

Equipment dapat memiliki:

- Base stats.
- Random attributes.
- Enchantment.
- Enhancement level.
- Durability jika diperlukan.
- Special abilities.

Gunakan data-driven item definitions.

Jangan membuat logika item secara manual pada setiap UI atau sistem.

20. INVENTORY SYSTEM

Fitur:

- Inventory grid.
- Hotbar.
- Item stacking.
- Drag and drop.
- Touch-friendly item interaction.
- Item sorting.
- Category filter.
- Search.
- Item tooltip.
- Equip.
- Unequip.
- Use.
- Drop.
- Sell.
- Lock item.
- Favorite item.
- Storage chest.

Item langka dan item penting harus memiliki perlindungan dari penjualan atau penghapusan tidak sengaja.

Inventory harus memiliki data validation untuk mencegah kehilangan atau duplikasi item.

21. CRAFTING AND FORGING

Crafting mencakup:

- Smelting.
- Weapon crafting.
- Armor crafting.
- Tool crafting.
- Furniture crafting.
- Cooking.
- Potion crafting.
- Enchantment.

Recipe memiliki:

- Required materials.
- Required profession level.
- Required crafting station.
- Crafting duration jika diperlukan.
- Output.
- Quality modifiers.

Buat crafting interface yang menampilkan bahan yang tersedia dan bahan yang masih kurang.

Material hanya boleh dikurangi ketika transaksi crafting berhasil.

22. ECONOMY SYSTEM

Gunakan Gold sebagai mata uang utama sementara.

Sumber penghasilan:

- Menjual hasil panen.
- Menjual ikan.
- Menjual material.
- Menjual equipment.
- Menyelesaikan quest.
- Menjual makanan.
- Menjalankan bisnis.
- Mengalahkan monster.

Pengeluaran:

- Benih.
- Equipment.
- Upgrade.
- Furniture.
- Rumah.
- Lahan.
- Hewan.
- Material.
- Consumables.
- Transportasi jika diperlukan.

Ekonomi antarprofesi harus saling terhubung.

Contoh:

Farmer menghasilkan bahan makanan.

Chef mengolah bahan makanan menjadi buff.

Miner menghasilkan mineral.

Blacksmith mengolah mineral menjadi equipment.

Warrior menggunakan equipment untuk memperoleh material monster.

Merchant menjual hasil produksi.

Hindari money inflation dan sumber penghasilan yang terlalu dominan.

Gunakan konfigurasi harga dan simulasi balancing yang dapat diperbarui.

23. MERCHANT AND BUSINESS SYSTEM

Pemain dapat membuka toko sendiri setelah memenuhi persyaratan tertentu.

Jenis bisnis:

- General store.
- Farm shop.
- Restaurant.
- Blacksmith shop.
- Potion shop.
- Fishing shop.

Mekanisme:

- Menentukan barang yang dijual.
- Mengelola stock.
- Menentukan harga dalam batas wajar.
- Customer demand.
- Business reputation.
- Shop upgrade.
- Daily revenue.

Sistem bisnis tidak boleh membutuhkan multiplayer.

Gunakan simulated NPC economy.

24. TIME AND CALENDAR

Gunakan in-game time yang independen dari waktu perangkat.

Siklus:

- Morning.
- Noon.
- Afternoon.
- Evening.
- Night.

Target balancing awal:

- Satu hari permainan sekitar 20–30 menit aktivitas nyata.
- Empat musim.
- Setiap musim memiliki 30 hari permainan.

Musim:

- Spring.
- Summer.
- Autumn.
- Winter.

Waktu memengaruhi:

- NPC schedule.
- Shop opening hours.
- Crop growth.
- Monster spawn.
- Fishing.
- Weather.
- Festival.
- Lighting.

Waktu permainan harus berhenti ketika game ditutup atau dijeda.

Jangan menggunakan offline progression sebagai default untuk tanaman, hewan, dan kehidupan NPC.

Siapkan kemungkinan offline progression terbatas sebagai fitur opsional pada masa depan.

25. WEATHER AND SEASON SYSTEM

Weather:

- Sunny.
- Cloudy.
- Rain.
- Thunderstorm.
- Fog.
- Snow.

Weather memengaruhi:

- Visual environment.
- Crop growth.
- Fishing opportunities.
- Monster spawning.
- NPC activity.
- Rare discoveries.

Season memengaruhi warna lingkungan, tanaman, festival, cuaca, dan aktivitas.

Transisi pencahayaan dan cuaca harus halus.

26. NPC SYSTEM

NPC harus memiliki identitas dan kehidupan masing-masing.

Data NPC:

- Name.
- Personality.
- Occupation.
- Home.
- Daily schedule.
- Relationship level.
- Favorite items.
- Disliked items.
- Dialogue.
- Quest.
- Birthday.

NPC dapat:

- Berjalan ke lokasi tertentu.
- Bekerja.
- Beristirahat.
- Berbelanja.
- Berinteraksi dengan NPC lain.
- Mengikuti festival.
- Mengubah dialog berdasarkan situasi.

Gunakan schedule system yang efisien.

NPC yang jauh dari pemain dapat disimulasikan secara sederhana tanpa rendering penuh.

27. RELATIONSHIP AND FAMILY

Relationship progression:

- Stranger.
- Acquaintance.
- Friend.
- Close Friend.
- Best Friend.
- Romantic Partner.
- Spouse.

Pemain dapat meningkatkan hubungan melalui percakapan, hadiah, quest, dan event.

Tambahkan:

- Birthday events.
- Heart events.
- Friendship rewards.
- Marriage.
- Family life.
- Home expansion.

Hubungan romantis hanya tersedia untuk karakter dewasa yang sesuai.

Jangan membuat sistem relationship sebagai kewajiban untuk menyelesaikan game.

28. HOUSING AND BUILDING

Pemain memiliki rumah dan lahan pribadi.

Fitur:

- House upgrade.
- Room expansion.
- Furniture placement.
- Interior decoration.
- Storage.
- Farm expansion.
- Barn.
- Chicken coop.
- Workshop.
- Greenhouse.
- Shop building.

Gunakan placement system dengan preview, collision validation, rotation, confirm, dan cancel.

Furniture dapat dipindahkan kembali tanpa kehilangan item.

29. QUEST SYSTEM

Jenis quest:

- Main story.
- Side quest.
- Daily quest.
- Profession quest.
- NPC quest.
- Guild quest.
- Exploration quest.
- Hidden quest.

Quest objectives:

- Gather.
- Deliver.
- Craft.
- Defeat.
- Discover.
- Interact.
- Escort jika diperlukan.

Quest harus memiliki state yang jelas:

Available → Accepted → In Progress → Completed → Reward Claimed.

Reward hanya dapat diterima satu kali.

Quest tracker harus mudah dipahami dan dapat menunjukkan arah tujuan.

Main story tidak boleh menghilangkan kebebasan pemain.

30. DISCOVERY AND COLLECTION

Buat Discovery Journal sebagai salah satu sistem utama jangka panjang.

Kategori koleksi:

- Monster.
- Boss.
- Fish.
- Crop.
- Animal.
- Mineral.
- Herb.
- Weapon.
- Armor.
- Recipe.
- Artifact.
- Location.
- Secret item.

Setiap discovery baru memberikan feedback visual dan informasi yang menarik.

Item yang belum ditemukan dapat ditampilkan sebagai siluet atau tanda tanya.

Tambahkan collection completion rewards.

Gunakan rarity dan RNG secara terkontrol.

Rare discovery dapat dipengaruhi oleh:

- Luck.
- Profession level.
- Equipment.
- Location.
- Weather.
- Season.
- Time.
- Special conditions.

Jangan membuat seluruh progression bergantung pada keberuntungan.

31. DUNGEON SYSTEM

Dungeon memiliki:

- Multiple rooms.
- Monster encounters.
- Resource nodes.
- Treasure chest.
- Puzzle.
- Elite monster.
- Boss.
- Rare rewards.

Gunakan handcrafted dungeon sebagai fondasi awal.

Procedural dungeon dapat ditambahkan setelah sistem dasar stabil.

Dungeon harus memiliki checkpoint dan exit system.

Pemain harus dapat meninggalkan dungeon tanpa kehilangan seluruh progres permanen.

32. FESTIVAL AND WORLD EVENTS

Contoh festival:

- Spring Flower Festival.
- Fishing Competition.
- Harvest Festival.
- Cooking Competition.
- Winter Celebration.
- Adventurer Tournament.
- Merchant Festival.

Tambahkan world events seperti:

- Traveling merchant.
- Rare monster appearance.
- Meteor shower.
- Magical storm.
- Hidden treasure event.

Event harus memiliki reward, visual identity, dan aktivitas unik.

33. USER INTERFACE

Gunakan UI minimalis, cerah, premium, dan mudah dibaca.

Tema visual:

- Fantasy parchment.
- Warm cream.
- Wooden accents.
- Soft gold.
- Green dan blue accents.

Gunakan font yang jelas dan konsisten.

Hindari background hitam besar yang menutupi seluruh permainan.

HUD utama:

- Health.
- Stamina.
- Mana.
- Gold.
- Time.
- Date.
- Weather.
- Minimap.
- Quest tracker.
- Hotbar.

Menu utama:

- Inventory.
- Character.
- Professions.
- Skills.
- Journal.
- Quest.
- World Map.
- Crafting.
- Relationships.
- Settings.

Tambahkan:

- Responsive UI.
- Smooth transitions.
- Tooltip.
- Confirmation dialog.
- Item rarity feedback.
- Notification.
- Tutorial hints.

UI harus memiliki desain konsisten di PC dan mobile.

34. MAP AND NAVIGATION

Sediakan minimap dan world map.

Minimap menampilkan:

- Player position.
- Important NPC.
- Quest objective.
- Shop.
- Entrance.
- Exit.

World map menampilkan wilayah yang telah ditemukan.

Gunakan fog of discovery untuk wilayah yang belum dijelajahi.

Tambahkan waypoint dan fast travel setelah persyaratan tertentu terpenuhi.

35. AUDIO SYSTEM

Gunakan musik dan sound effects orisinal atau berlisensi sesuai.

Audio categories:

- Background music.
- Ambient sound.
- UI sound.
- Combat sound.
- Gathering sound.
- Footstep.
- Weather sound.
- Animal sound.
- NPC interaction sound.

Musik dapat berubah berdasarkan wilayah, waktu, cuaca, dan combat.

Sediakan pengaturan volume terpisah.

Pastikan audio mengikuti browser autoplay restrictions.

36. SAVE DATA SYSTEM

Ini merupakan sistem kritis.

Gunakan IndexedDB untuk menyimpan:

- Character data.
- Position.
- Inventory.
- Equipment.
- Gold.
- Profession experience.
- Skills.
- Quest progress.
- Discovery Journal.
- NPC relationships.
- Farm state.
- Animal state.
- House state.
- Business state.
- World state.
- Time and calendar.
- Settings.

Autosave dilakukan secara berkala dan setelah aktivitas penting.

Gunakan:

- Save schema version.
- Data validation.
- Save migration.
- Transactional save.
- Backup save.
- Corruption recovery.
- Manual save.
- Export save.
- Import save.

Jangan hanya mengandalkan penyimpanan saat browser ditutup.

Tangani tab suspension, browser refresh, crash, dan kehilangan koneksi.

Progres harus tetap tersedia ketika pemain membuka kembali game pada browser dan perangkat yang sama, selama data browser tidak dihapus.

Jelaskan bahwa IndexedDB bukan cloud save.

Sediakan export/import agar pemain dapat memindahkan atau mencadangkan progres secara manual.

Jangan mengklaim save data permanen tanpa batas apabila browser storage dapat dihapus.

37. TECHNICAL ARCHITECTURE

Gunakan modular architecture dengan pemisahan simulation, rendering, input, UI, dan persistence.

Struktur awal:

- src/core
- src/engine
- src/world
- src/entities
- src/components
- src/systems
- src/gameplay
- src/professions
- src/combat
- src/items
- src/inventory
- src/crafting
- src/economy
- src/quests
- src/npc
- src/farming
- src/livestock
- src/housing
- src/audio
- src/ui
- src/save
- src/config
- src/utils
- public/assets
- tests
- docs

Core systems:

- GameLoop.
- SceneManager.
- WorldManager.
- EntityManager.
- InputManager.
- CameraController.
- CollisionSystem.
- AnimationSystem.
- EventBus.
- AssetManager.
- AudioManager.
- SaveManager.
- UIManager.
- TimeManager.
- WeatherManager.

Gunakan fixed timestep untuk simulation yang membutuhkan konsistensi.

Rendering dapat menggunakan variable frame rate.

Gunakan centralized game state dengan data ownership yang jelas.

Hindari circular dependencies, global mutable state yang tidak terkontrol, dan file berukuran terlalu besar.

Semua sistem utama harus dapat diuji secara independen.

38. PERFORMANCE OPTIMIZATION

Mobile-first optimization adalah prioritas.

Target:

- 30 FPS stabil pada perangkat mobile kelas menengah yang kompatibel.
- 60 FPS sebagai target perangkat yang lebih kuat.
- Loading time sesingkat mungkin.
- Tidak terjadi memory leak ketika berpindah wilayah.

Gunakan:

- Low-poly meshes.
- Texture atlas.
- Mesh instancing.
- Frustum culling.
- Distance culling.
- Object pooling.
- Level of detail jika diperlukan.
- Asset compression.
- Lazy loading.
- Zone-based loading.
- Simplified collision.
- Shared materials.
- Optimized skeletal animation.
- Limited dynamic lights.
- Adjustable shadow quality.
- Dynamic resolution scaling jika diperlukan.

Sediakan graphics settings:

- Low.
- Medium.
- High.
- Custom.

Jangan mengorbankan seluruh kualitas visual hanya untuk mengejar performa.

Lakukan pengukuran performa sebelum menentukan optimasi lanjutan.

39. ASSET PRODUCTION

Prioritaskan aset orisinal yang dapat dibuat melalui kode, procedural modeling, atau free licensed assets.

Gunakan GLB untuk aset kompleks.

Buat asset registry yang mencatat:

- Asset ID.
- File location.
- Asset type.
- License.
- Source.
- Polygon count jika relevan.
- Texture information.
- Animation information.

Jangan menggunakan aset berhak cipta tanpa izin.

Jangan mengandalkan URL aset eksternal yang tidak stabil.

Simpan aset yang diizinkan secara lokal dalam repository atau mekanisme distribusi yang sesuai.

Buat aset reusable untuk bangunan, pohon, batu, tanaman, furniture, equipment, karakter, dan monster.

40. FIRST SESSION EXPERIENCE

Lima menit pertama harus menarik dan mudah dipahami.

Alur awal:

1. Character creation sederhana.
2. Pemain tiba di Greenvale Village.
3. NPC memperkenalkan rumah pemain.
4. Pemain menerima starter tools.
5. Pemain mencoba aktivitas pertama.
6. Pemain memperoleh reward.
7. Pemain melihat beberapa kemungkinan profesi.
8. Pemain bebas menentukan aktivitas berikutnya.

Hindari tutorial yang terlalu panjang.

Gunakan contextual tutorial.

Pemain harus dapat mencoba farming, gathering, dan combat dasar dalam sesi awal setelah fitur tersebut tersedia.

Berikan tujuan awal yang jelas tanpa memaksa pemain mengikuti satu profesi.

41. BALANCING PHILOSOPHY

- Early game cepat dan menyenangkan.
- Mid game membuka pilihan dan strategi.
- Endgame memiliki target jangka panjang.
- Tidak ada profesi yang sepenuhnya tidak berguna.
- Tidak ada aktivitas yang hanya membuang waktu.
- Reward harus sesuai dengan effort.
- RNG harus memberikan excitement tanpa menghilangkan progression.
- Hindari pay-to-win.

Seluruh angka balancing harus disimpan dalam configuration files.

Jangan menyebarkan angka balancing secara hardcoded di banyak sistem.

42. DEVELOPMENT ROADMAP

M0 — Project Foundation

- Repository setup.
- Technology stack.
- Project architecture.
- Documentation.
- Development environment.
- Build pipeline.
- Testing setup.
- GitHub Pages configuration.

M1 — Core Engine

- Three.js scene.
- Rendering.
- Lighting.
- Game loop.
- Asset loading.
- Input.
- Character controller.
- Isometric camera.
- Collision.
- Basic animation.
- Responsive viewport.

M2 — Greenvale Village

- Terrain.
- Village layout.
- Buildings.
- Roads.
- Vegetation.
- Player house.
- Farm area.
- Interior.
- NPC placeholders.
- Environmental lighting.

M3 — Core Gameplay

- Player stats.
- Inventory.
- Item database.
- Hotbar.
- Interaction system.
- Equipment.
- Gathering.
- Save data.
- Autosave.

M4 — Farming and Livestock

- Soil system.
- Planting.
- Watering.
- Crop growth.
- Harvesting.
- Crop quality.
- Livestock.
- Animal products.
- Farm expansion.

M5 — Combat and Adventure

- Weapons.
- Combat.
- Enemy AI.
- Monster models.
- Loot.
- Skills.
- Magic.
- First forest.
- First dungeon.
- First boss.

M6 — Profession System

- Profession experience.
- Profession levels.
- Skill trees.
- Profession unlocks.
- Profession quests.
- Mastery system.

M7 — Crafting and Economy

- Mining.
- Woodcutting.
- Smelting.
- Blacksmith.
- Crafting.
- Cooking.
- Fishing.
- Shops.
- Economy.
- Merchant system.

M8 — Living World

- Time.
- Calendar.
- Weather.
- Seasons.
- NPC schedules.
- Dialogue.
- Relationship.
- Festival.

M9 — Housing and Business

- House upgrade.
- Furniture.
- Building placement.
- Farm expansion.
- Shop ownership.
- Simulated customers.
- Business progression.

M10 — World Expansion

- Royal Capital.
- Mystic Lake.
- Frostpeak Mountain.
- Ancient Ruins.
- Additional quests.
- Additional monsters.
- Additional resources.

M11 — Collection and Endgame

- Discovery Journal.
- Rare mutations.
- Legendary equipment.
- Hidden areas.
- Secret discoveries.
- Forgotten Realm.
- Endgame bosses.

M12 — Full Polishing

- Character model improvements.
- Environment improvements.
- Animation improvements.
- VFX.
- Audio.
- UI/UX.
- Mobile controls.
- Performance optimization.
- Balancing.
- Bug fixing.

M13 — Release Preparation

- Full regression testing.
- Save migration testing.
- Mobile compatibility.
- Browser compatibility.
- Accessibility.
- Production build.
- GitHub Pages deployment.
- Release documentation.
- Final quality audit.

Pecah setiap milestone menjadi sub-milestone yang memiliki deliverable dan acceptance criteria jelas.

43. QUALITY ASSURANCE

Lakukan audit setiap menyelesaikan milestone.

Periksa:

- Build errors.
- TypeScript errors.
- Console errors.
- Gameplay bugs.
- Collision bugs.
- Animation bugs.
- UI overflow.
- Mobile control.
- Performance.
- Memory leak.
- Save data integrity.
- Item duplication.
- Quest duplication.
- Economy exploits.
- Missing assets.
- Broken references.

Gunakan automated tests apabila memungkinkan.

Jangan menyatakan fitur PASS apabila belum benar-benar diuji.

Bedakan status:

- Implemented.
- Tested.
- Verified.
- Blocked.
- Pending.

Jika browser atau perangkat fisik tidak tersedia, laporkan keterbatasan pengujian secara jelas.

44. GITHUB AND DEVELOPMENT DOCUMENTATION

Gunakan repository GitHub sebagai single source of truth.

Buat dan pelihara:

- AGENTS.md
- README.md
- docs/MASTER_PLAN.md
- docs/GAME_DESIGN.md
- docs/ARCHITECTURE.md
- docs/ROADMAP.md
- docs/PROGRESS.md
- docs/BALANCING.md
- docs/ASSET_REGISTRY.md
- docs/TEST_REPORT.md
- docs/KNOWN_ISSUES.md
- CHANGELOG.md

AGENTS.md harus berisi aturan pengembangan yang wajib dibaca pada setiap sesi Codex baru.

PROGRESS.md harus mencatat:

- Milestone aktif.
- Sub-milestone aktif.
- Fitur selesai.
- Fitur belum selesai.
- Hasil pengujian.
- Known issues.
- Next action.

Lakukan commit setelah perubahan yang bermakna.

Jangan menghapus riwayat repository atau melakukan destructive Git operation tanpa persetujuan.

Jangan menyimpan API key, password, token, atau credential dalam repository.

45. DEVELOPMENT WORKFLOW

Gunakan metode:

PLAN → IMPLEMENT → TEST → AUDIT → FIX → DOCUMENT → COMMIT.

Pada setiap milestone:

1. Pahami target.
2. Periksa kondisi repository.
3. Baca dokumentasi proyek.
4. Tentukan implementation plan.
5. Implementasikan fitur.
6. Jalankan pengujian.
7. Audit hasil.
8. Perbaiki masalah yang ditemukan.
9. Perbarui dokumentasi.
10. Commit perubahan.
11. Laporkan hasil secara ringkas.

Jangan meminta konfirmasi untuk keputusan teknis kecil yang dapat diselesaikan secara mandiri.

Minta persetujuan apabila:

- Mengubah konsep utama.
- Mengubah technology stack.
- Membutuhkan layanan berbayar.
- Menghapus data penting.
- Melakukan perubahan besar yang sulit dikembalikan.
- Mengubah target platform.

Jangan mengerjakan ulang sistem yang sudah berfungsi tanpa alasan teknis yang jelas.

Jangan membuat backup file duplikat yang tidak diperlukan karena Git sudah menyediakan version history.

46. DEVELOPMENT EFFICIENCY

Optimalkan penggunaan waktu dan kuota AI.

- Hindari penjelasan berulang.
- Hindari membaca ulang seluruh repository tanpa kebutuhan.
- Gunakan dokumentasi sebagai persistent project context.
- Fokus pada file yang relevan.
- Kelompokkan perubahan yang saling berkaitan.
- Jalankan audit secara terstruktur.
- Hindari implementasi sementara yang akan langsung dibuang.
- Jangan menghasilkan laporan yang terlalu panjang setelah setiap perubahan kecil.

Gunakan output progress yang ringkas:

Milestone:
Completed:
Tests:
Known issues:
Next action:

Jangan mengklaim pekerjaan selesai apabila masih terdapat blocker yang belum diselesaikan.

47. RELEASE STANDARD

Game baru dapat dianggap siap dirilis apabila:

- Core gameplay berfungsi.
- Seluruh sistem utama saling terhubung.
- Save data stabil.
- Tidak ada critical bugs.
- Kontrol PC dan mobile nyaman.
- Visual konsisten.
- Performa memenuhi target yang telah diuji.
- Tutorial dapat dipahami.
- Progression memiliki tujuan jangka panjang.
- Tidak ada aset tanpa izin.
- Production build berhasil.
- Game dapat dimainkan melalui URL publik.

48. INITIAL EXECUTION ORDER

Mulai pengembangan sekarang.

Langkah pertama:

1. Periksa environment dan repository yang tersedia.
2. Buat repository baru apabila belum tersedia dan akses mengizinkan.
3. Simpan seluruh master prompt ini sebagai docs/MASTER_PLAN.md.
4. Buat AGENTS.md dan seluruh dokumentasi awal.
5. Tentukan technical architecture.
6. Pecah roadmap menjadi sub-milestone terperinci.
7. Implementasikan M0 dan M1.
8. Buat vertical slice berupa area desa kecil dengan karakter 3D yang dapat berjalan.
9. Terapkan kamera isometric, collision, lighting, dan kontrol PC serta mobile.
10. Buat production build.
11. Jalankan pengujian yang tersedia.
12. Siapkan deployment melalui GitHub Pages.
13. Laporkan URL preview jika deployment berhasil.

Untuk vertical slice pertama, prioritaskan karakter, lingkungan, kamera, kontrol, dan kualitas visual yang benar-benar dapat menjadi fondasi game akhir.

Jangan langsung mengimplementasikan seluruh 13 milestone sekaligus.

Setelah M0 dan M1 selesai, hentikan pengembangan fitur baru untuk melakukan evaluasi fondasi dan visual bersama saya.

MASTER PLAN ini menjadi standar utama pengembangan Everland: A New Life pada seluruh sesi berikutnya.
