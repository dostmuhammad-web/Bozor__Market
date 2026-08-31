export const categories = [
  { _id:'c1', name:'Elektronika', slug:'electronics', icon:'💻' },
  { _id:'c2', name:'Telefonlar', slug:'phones', icon:'📱' },
  { _id:'c3', name:'Kompyuterlar', slug:'computers', icon:'🖥️' },
  { _id:'c4', name:'Kiyim', slug:'clothing', icon:'👕' },
  { _id:'c5', name:'Oyoq kiyim', slug:'shoes', icon:'👟' },
  { _id:'c6', name:'Uy uchun', slug:'home', icon:'🏠' },
  { _id:'c7', name:'Go‘zallik', slug:'beauty', icon:'💄' },
  { _id:'c8', name:'Bolalar', slug:'kids', icon:'🧸' },
  { _id:'c9', name:'Sport', slug:'sports', icon:'⚽' },
  { _id:'c10', name:'Avto', slug:'auto', icon:'🚗' },
];

const brandsByCat = {
  electronics: ['Sony','Samsung','LG','JBL','Huawei','Canon','Apple','Xiaomi','Panasonic','Philips'],
  phones: ['Apple','Samsung','Xiaomi','Huawei','OPPO','Vivo','Realme','Nokia','Honor','Tecno'],
  computers: ['Apple','Asus','HP','Acer','Lenovo','Dell','MSI','Samsung','Huawei','Artel'],
  clothing: ['Zara','H&M','LC Waikiki',"Colin's",'Koton','Mango','Pull&Bear','Nike','Adidas','Puma'],
  shoes: ['Nike','Adidas','Puma','New Balance','Reebok','Asics','Converse','Vans','Skechers','Salomon'],
  home: ['Artel','Dyson','Tefal','LG','Samsung','Bosch','KitchenAid','Philips','Xiaomi','Hoff'],
  beauty: ['L\'Oreal','Maybelline','Garnier','Nivea','Dove','MAC','NYX','Essence','Avon','Oriflame'],
  kids: ['Lego','Mattel','Hasbro','Fisher-Price','Chicco','Anex','Lucky','FunToys','Kiddo','Barbie'],
  sports: ['Nike','Adidas','Puma','Decathlon','Reebok','Under Armour','Asics','Salomon','Wilson','Spalding'],
  auto: ['Bosch','Castrol','Michelin','Total','Mann','Liqui Moly','Toyota','Hyundai','Artel Auto','AvtoPro'],
};

const templatesByCat = {
  electronics: ['Smart TV 4K {size}"','Soundbar 2.1','Quloqchin {model}','Smart Watch','Kalonka Bluetooth','Fotoapparat','Darsoz','Proyektor','Akkumulyator','Kamera'],
  phones: ['Smartfon {model} {mem}GB','Telefon {model} Pro Max','Smartfon {model} Lite','Qopqoq {model}','Quvvatlagich {model}','G‘ilof {model}'],
  computers: ['Noutbuk {model} {ram}GB','Monitor {size}" {hz}Hz','Klaviatura Mexanik','Sichqoncha Gaming','SSD {mem}GB','Videokarta {model}','Printer Lazer'],
  clothing: ['Futbolka Premium','Jinsi Shim Skinny','Hoodie Oversize','Ko‘ylak Polo','Shim Chino','Kurtka Bomber','Sviter Jun','Short Yozgi','Palto Qishki','Koylak Ayollar'],
  shoes: ['Krossovka {model}','Keda Klassik','Botinka Qishki','Tuflisi Charm','Sandal yozgi','Krossovka Yugurish','Oq krossovka','Charm botinka'],
  home: ['Changyutgich Robot','Muzlatgich NoFrost {size}L','Kir yuvish mashina {size}kg','Tava {size}cm','Choynak Elektr','Mikser Stand {size}L','Dazmol Bug‘li','Havo Tozalagich'],
  beauty: ['Tonal krem Mat','Maskara Hajmli','Pomada {model}','Shampun {size}ml','Krem Yuz uchun','Atir {model}','Lab Bo‘yog‘i','Kiprik Bo‘yog‘i'],
  kids: ['Konstruktor {model}','Qo‘g‘irchoq Interaktiv','Mashinka Pultli','Kitob Rasmli','Velosiped 12"','Krossovka Bolalar','O‘yinchoq Robot','Puzzle 500'],
  sports: ['Velosiped Tog‘','Trenajor Yugurish','Gantel {size}kg','Futbol To‘pi','Krosovkalar Sport','Sumka Sport','Arqon Sakrash','Shlem Himoya'],
  auto: ['Moy dvigatel 5W-30 {size}L','Shina Qishki {size}R','Akkumulyator {size}Ah','Changyutgich Avto','Video registrator','Nasos Elektr','Asboblar To‘plami','Polik 3D'],
};

const sellers = [
  {name:'TechZone', isVerified:true},
  {name:'HomePlus', isVerified:true},
  {name:'ModaMark', isVerified:true},
  {name:'SportLife', isVerified:false},
  {name:'Bolajon', isVerified:true},
  {name:'Gozallik', isVerified:true},
  {name:'AvtoPro', isVerified:true},
  {name:'MegaSale', isVerified:false},
  {name:'TopBozor', isVerified:true},
  {name:'ArzonNARX', isVerified:false},
];

// picsum.photos 522 beradi -> unsplash ishonchli, placehold.co fallback
const imageBank = {
  electronics: [
    'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&auto=format&fit=crop&q=60',
  ],
  phones: [
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&auto=format&fit=crop&q=60',
  ],
  computers: [
    'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=60',
  ],
  clothing: [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&auto=format&fit=crop&q=60',
  ],
  shoes: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&auto=format&fit=crop&q=60',
  ],
  home: [
    'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1593359677879-a4bb92f367d8?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&auto=format&fit=crop&q=60',
  ],
  beauty: [
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&auto=format&fit=crop&q=60',
  ],
  kids: [
    'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1560506840-ec148e82a604?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1535572290543-960a8046f5af?w=600&auto=format&fit=crop&q=60',
  ],
  sports: [
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&auto=format&fit=crop&q=60',
  ],
  auto: [
    'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&auto=format&fit=crop&q=60',
  ],
};

function mulberry32(a){
  return function(){
    let t = a += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
}
const rand = mulberry32(42);
const randInt = (min,max)=> Math.floor(rand()*(max-min+1))+min;
const randFloat = (min,max,dec=1)=> parseFloat((rand()*(max-min)+min).toFixed(dec));

function genName(cat, brand, i){
  const tpls = templatesByCat[cat];
  let tpl = tpls[i % tpls.length];
  tpl = tpl.replace('{size}', String(randInt(22,65)))
           .replace('{model}', ['Ultra','Pro','Max','Lite','X','S','GT','Prime','Neo','Air'][randInt(0,9)])
           .replace('{mem}', String([64,128,256,512,1000][randInt(0,4)]))
           .replace('{ram}', String([8,16,32][randInt(0,2)]))
           .replace('{hz}', String([60,144,165,240][randInt(0,3)]));
  const suffix = i % 7 === 0 ? ' Premium' : i % 5 === 0 ? ' 2024' : '';
  return `${brand} ${tpl}${suffix}`.trim();
}

function genPrice(cat){
  const ranges = {
    electronics: [800000, 15000000],
    phones: [1200000, 16000000],
    computers: [2500000, 28000000],
    clothing: [99000, 900000],
    shoes: [250000, 1800000],
    home: [300000, 9000000],
    beauty: [40000, 600000],
    kids: [60000, 5000000],
    sports: [120000, 7000000],
    auto: [90000, 4500000],
  };
  const [min,max] = ranges[cat] || [100000, 5000000];
  const base = randInt(min, max);
  return Math.round(base/1000)*1000;
}

function generateProducts(count=1200){
  const cats = categories.map(c=>c.slug);
  const list=[];
  for(let i=0;i<count;i++){
    const cat = cats[i % cats.length];
    const brands = brandsByCat[cat];
    const brand = brands[randInt(0, brands.length-1)];
    const price = genPrice(cat);
    const hasDiscount = rand() < 0.62;
    const disc = hasDiscount ? randInt(5,35) : 0;
    const oldPrice = disc ? Math.round(price / (1 - disc/100) / 1000)*1000 : null;
    const stock = rand() < 0.06 ? 0 : randInt(1,120);
    const rating = randFloat(4.0,5.0,1);
    const reviewsCount = randInt(5, 2200);
    const seller = sellers[randInt(0, sellers.length-1)];
    const name = genName(cat, brand, i);
    const id = `p${i+1}`;
    const bank = imageBank[cat] || imageBank.electronics;
    const img1 = bank[randInt(0, bank.length-1)];
    const img2 = bank[randInt(0, bank.length-1)];
    list.push({
      _id: id,
      name,
      price,
      oldPrice,
      discount: disc,
      images: [img1, img2],
      category: cat,
      brand,
      stock,
      rating,
      reviewsCount,
      seller,
      description: `${brand} brendidan ${cat} kategoriyasidagi sifatli mahsulot. Bozor kafolati, 15 kunda qaytarish, 1 kunda yetkazish.`
    });
  }
  // ensure first 24 keep handcrafted highlight feel by overriding
  const highlights = [
    { _id:'p1', name:'iPhone 15 Pro 128GB Natural Titanium', price:14500000, oldPrice:16900000, discount:14, images:['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600'], category:'phones', brand:'Apple', stock:18, rating:4.9, reviewsCount:234, seller:{name:'TechZone', isVerified:true}, description:'Titan korpus, A17 Pro chip, super kamera.' },
    { _id:'p2', name:'Samsung Galaxy S24 Ultra 512GB', price:13800000, oldPrice:15500000, discount:11, images:['https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600'], category:'phones', brand:'Samsung', stock:12, rating:4.8, reviewsCount:189, seller:{name:'TechZone', isVerified:true}, description:'200MP kamera, S Pen, titanium frame.' },
    { _id:'p3', name:'MacBook Air M2 256GB Midnight', price:18500000, oldPrice:21000000, discount:12, images:['https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600'], category:'computers', brand:'Apple', stock:7, rating:4.9, reviewsCount:98, seller:{name:'TechZone', isVerified:true}, description:'M2 chip, 13.6" Liquid Retina, 18 soat batareya.' },
    { _id:'p4', name:'Sony WH-1000XM5 Noise Canceling', price:4200000, oldPrice:4800000, discount:12, images:['https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600'], category:'electronics', brand:'Sony', stock:32, rating:4.8, reviewsCount:412, seller:{name:'TechZone', isVerified:true}, description:'Industriya yetakchisi shovqin tozalash.' },
  ];
  highlights.forEach((h,idx)=>{ list[idx]=h; });
  return list;
}

export const products = generateProducts(1250);

export const getProductById = (id) => products.find(p=>p._id===id);
export const searchProducts = (q) => {
  if(!q) return products;
  const s=q.toLowerCase();
  return products.filter(p=> p.name.toLowerCase().includes(s) || p.brand.toLowerCase().includes(s) || p.category.includes(s) );
};
