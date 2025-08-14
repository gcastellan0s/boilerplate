<template>
  <q-card class="no-shadow fit card_style" bordered>
    <q-card-section>
      <div class="label text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">Kitchen Sink</div>
    </q-card-section>
    <q-table
      :rows="products"
      :columns="columns" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
      row-key="id"
    >
      <template v-slot:body="props">
        <q-tr :props="props">
          <q-td key="product_name" :props="props">
            <q-item dense v-close-popup>
              <q-item-section avatar>
                <q-avatar>
                  <img :src="props.row.product.image" alt="">
                </q-avatar>
              </q-item-section>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : ''">{{ props.row.product.name }}</q-item-label>
                <q-item-label caption :class="$q.dark.isActive ? 'dark_text' : ''">{{ props.row.product.brand }}</q-item-label>
              </q-item-section>
            </q-item>
          </q-td>
          <q-td key="date" :props="props">
            {{ props.row.date }}
          </q-td>
          <q-td key="product_category" :props="props">
            <q-item dense v-close-popup>
              <q-item-section avatar>
                <q-avatar>
                  <Icon :icon="categoryIconFilter(props.row.product.category).icon"/>
                </q-avatar>
              </q-item-section>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : ''">>{{ props.row.product.category }}</q-item-label>
              </q-item-section>
            </q-item>
          </q-td>
          <q-td key="buyer_name" :props="props">
            <q-item dense v-close-popup>
              <q-item-section avatar>
                <q-avatar>
                  <img :src="props.row.buyer.avatar" alt="">
                </q-avatar>
              </q-item-section>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : ''">{{ props.row.buyer.name }}</q-item-label>
              </q-item-section>
            </q-item>
          </q-td>
          <q-td key="payment" :props="props">
            <div>
              <span class="text-primary font-weight-medium text-body1">${{ props.row.payment.paid_amount }}</span>
              <span v-if="props.row.payment.paid_amount !== props.row.payment.total">/{{
                  props.row.payment.total
                }}</span><br/>
            </div>
            <span class="text-subtitle2 text-no-wrap" :class="$q.dark.isActive ? 'dark_text' : ''">{{ props.row.payment.received_payment_status }}</span>
          </q-td>
          <q-td key="status" :props="props">
            <q-chip :dark="false" dense color="primary" text-color="white" label="Completed"
                    v-if="props.row.payment.status=='Completed'"/>
            <q-chip :dark="false" dense color="blue-2" text-color="white" label="Confirmed"
                    v-if="props.row.payment.status=='Confirmed'"/>
            <q-chip :dark="false" dense color="red" text-color="white" label="Rejected" v-if="props.row.status==3"/>
            <q-chip :dark="false" dense color="teal" text-color="white" label="Resigned" v-if="props.row.status==4"/>
            <q-chip :dark="false" dense color="deep-orange" text-color="white" label="Applied" v-if="props.row.status==5"/>
          </q-td>
          <q-td key="delete" :props="props">
            <q-btn icon="delete" flat dense rounded/>
          </q-td>
        </q-tr>
      </template>
    </q-table>
  </q-card>
</template>

<script>
import img1 from '../../assets/eCommerce/1.png';
import img2 from '../../assets/eCommerce/2.png';
import img3 from '../../assets/eCommerce/3.png';
import img4 from '../../assets/eCommerce/4.png';
import img5 from '../../assets/eCommerce/5.png';
import img6 from '../../assets/eCommerce/6.png';
import img7 from '../../assets/eCommerce/7.png';
import img8 from '../../assets/eCommerce/8.png';
import img9 from '../../assets/eCommerce/9.png';
import img11 from '../../assets/eCommerce/11.png';
import img16 from '../../assets/eCommerce/16.png';
import img18 from '../../assets/eCommerce/18.png';
import img20 from '../../assets/eCommerce/20.png';
import img26 from '../../assets/eCommerce/26.png';


const categoryIcons = [
  {
    name: 'Mouse',
    icon: 'tabler-mouse',
    color: 'warning',
  },
  {
    name: 'Glass',
    icon: 'tabler-eyeglass',
    color: 'primary',
  },
  {
    name: 'Smart Watch',
    icon: 'tabler-device-watch',
    color: 'success',
  },
  {
    name: 'Bag',
    icon: 'tabler-briefcase',
    color: 'info',
  },
  {
    name: 'Storage Device',
    icon: 'tabler-device-audio-tape',
    color: 'warning',
  },
  {
    name: 'Bluetooth',
    icon: 'tabler-bluetooth',
    color: 'error',
  },
  {
    name: 'Gaming',
    icon: 'tabler-device-gamepad-2',
    color: 'warning',
  },
  {
    name: 'Home',
    icon: 'tabler-home',
    color: 'error',
  },
  {
    name: 'VR',
    icon: 'tabler-badge-vr',
    color: 'primary',
  },
  {
    name: 'Shoes',
    icon: 'tabler-shoe',
    color: 'success',
  },
  {
    name: 'Electronics',
    icon: 'tabler-cpu',
    color: 'info',
  },
  {
    name: 'Projector',
    icon: 'tabler-theater',
    color: 'warning',
  },
  {
    name: 'IPod',
    icon: 'tabler-device-airpods',
    color: 'error',
  },
  {
    name: 'Keyboard',
    icon: 'tabler-keyboard',
    color: 'primary',
  },
  {
    name: 'Smart Phone',
    icon: 'tabler-device-mobile',
    color: 'success',
  },
  {
    name: 'Smart TV',
    icon: 'tabler-device-tv',
    color: 'info',
  },
  {
    name: 'Google Home',
    icon: 'tabler-brand-google',
    color: 'warning',
  },
  {
    name: 'Mac',
    icon: 'tabler-brand-apple',
    color: 'error',
  },
  {
    name: 'Headphone',
    icon: 'tabler-headphones',
    color: 'primary',
  },
  {
    name: 'IMac',
    icon: 'tabler-device-imac',
    color: 'success',
  },
  {
    name: 'IPhone',
    icon: 'tabler-brand-apple',
    color: 'warning',
  },
]

const categoryIconFilter = categoryName => {
  const index = categoryIcons.findIndex(category => category.name === categoryName)
  if (index !== -1)
    return {
      icon: categoryIcons[index].icon,
      color: categoryIcons[index].color,
    }

  return [{
    icon: 'mdi-help-circle-outline',
    color: 'primary',
  }]
}

export default {
  name: "ProductListTable",
  data() {
    return {
      columns: [
        {
          label: 'PRODUCT',
          field: 'product.name',
          name: 'product_name',
          align: 'left'
        },
        {
          label: 'DATE',
          field: 'date',
          name: 'date',
          align: 'left'
        },
        {
          label: 'CATEGORY',
          field: 'product.category',
          name: 'product_category',
          align: 'left'
        },
        {
          label: 'BUYERS',
          field: 'buyer.name',
          name: 'buyer_name',
          align: 'left'
        },
        {
          label: 'PAYMENT',
          field: 'payment',
          name: 'payment',
          align: 'left',
          sortable: false
        },
        {
          label: 'STATUS',
          field: 'status',
          name: 'status',
          align: 'left',
          sortable: false
        },
        {
          label: 'DELETE',
          field: 'delete',
          name: 'delete',
          align: 'left',
          sortable: false
        }
      ],
      selected: [],
      products: [
        {
          "product": {
            "id": 19,
            "name": "OnePlus 7 Pro",
            "slug": "one-plus-7-pro-19",
            "brand": "Philips",
            "category": "Smart Phone",
            "price": 14.99,
            "image": img9,
            "hasFreeShipping": false,
            "rating": 4,
            "description": "The OnePlus 7 Pro features a brand new design, with a glass back and front and curved sides. The phone feels very premium but it’s also very heavy. The Nebula Blue variant looks slick but it’s quite slippery, which makes single-handed use a real challenge. It has a massive 6.67-inch ‘Fluid AMOLED’ display with a QHD+ resolution, 90Hz refresh rate and support for HDR 10+ content. The display produces vivid colours, deep blacks and has good viewing angles."
          },
          "date": "30 Apr 2020",
          "buyer": {
            "name": "Ana Smith",
            "avatar": img3,
          },
          "payment": {
            "total": 984,
            "received_payment_status": "Fully Paid",
            "paid_amount": 984,
            "status": "Completed"
          }
        },
        {
          "product": {
            "id": 21,
            "name": "Google - Google Home",
            "slug": "google-google-home-white-slate-fabric-21",
            "brand": "Google",
            "category": "Google Home",
            "price": 129.29,
            "image": img7,
            "hasFreeShipping": true,
            "rating": 4,
            "description": "Simplify your everyday life with the Google Home, a voice-activated speaker powered by the Google Assistant. Use voice commands to enjoy music, get answers from Google and manage everyday tasks. Google Home is compatible with Android and iOS operating systems, and can control compatible smart devices such as Chromecast or Nest."
          },
          "date": "11 Jul 2020",
          "buyer": {
            "name": "Lindsay Green",
            "avatar": img8,
          },
          "payment": {
            "total": 1101,
            "received_payment_status": "Fully Paid",
            "paid_amount": 1101,
            "status": "Completed"
          }
        },
        {
          "product": {
            "id": 17,
            "name": "Nike Air Max",
            "slug": "72-9301-speaker-wire-harness-adapter-for-most-plymouth-dodge-and-mitsubishi-vehicles-multi-17",
            "description": "With a bold application of colorblocking inspired by modern art styles, the Nike Air Max 270 React sneaker is constructed with layers of lightweight material to achieve its artful look and comfortable feel.",
            "brand": "Nike",
            "category": "Shoes",
            "price": 81.99,
            "image": img11,
            "hasFreeShipping": true,
            "rating": 5
          },
          "date": "06 Jan 2021",
          "buyer": {
            "name": "Ethan Lee",
            "avatar": img1,
          },
          "payment": {
            "total": 726,
            "received_payment_status": "Partially Paid",
            "paid_amount": 126,
            "status": "Confirmed"
          }
        },
        {
          "product": {
            "id": 2,
            "name": "Bose Frames Tenor",
            "slug": "bose-frames-tenor-rectangular-polarized-bluetooth-audio-sunglasses-2",
            "description": "Redesigned for luxury — Thoughtfully refined and strikingly elegant, the latest Bose sunglasses blend enhanced features and designs for an elevated way to listen",
            "brand": "Bose",
            "category": "Glass",
            "price": 249,
            "image": img26,
            "hasFreeShipping": false,
            "rating": 4
          },
          "date": "21 Aug 2020",
          "buyer": {
            "name": "Scott Miller",
            "avatar": img7,
          },
          "payment": {
            "total": 646,
            "received_payment_status": "Partially Paid",
            "paid_amount": 345,
            "status": "Confirmed"
          }
        },
        {
          "product": {
            "id": 25,
            "name": "Apple iMac 27-inch",
            "slug": "apple-i-mac-27-inch-25",
            "brand": "Apple",
            "category": "IMac",
            "price": 999.99,
            "image": img3,
            "hasFreeShipping": true,
            "rating": 4,
            "description": "The all-in-one for all. If you can dream it, you can do it on iMac. It’s beautifully & incredibly intuitive and packed with tools that let you take any idea to the next level. And the new 27-inch model elevates the experience in a way, with faster processors and graphics, expanded memory and storage, enhanced audio and video capabilities, and an even more stunning Retina 5K display. It’s the desktop that does it all — better and faster than ever."
          },
          "date": "21 Aug 2020",
          "buyer": {
            "name": "Brandon Brooks",
            "avatar": img5,
          },
          "payment": {
            "total": 1005,
            "received_payment_status": "Partially Paid",
            "paid_amount": 21,
            "status": "Confirmed"
          }
        },
        {
          "product": {
            "id": 12,
            "name": "Adidas Mens Tech Response Shoes",
            "slug": "adidas-mens-tech-response-shoes-12",
            "description": "Comfort + performance. Designed with materials that are durable, lightweight, and extremely comfortable. Core performance delivers the perfect mix of fit, style, and all-around performance.",
            "brand": "Adidas",
            "category": "Shoes",
            "price": 54.59,
            "image": img16,
            "hasFreeShipping": false,
            "rating": 5
          },
          "date": "10 Mar 2021",
          "buyer": {
            "name": "Henry Mann",
            "avatar": img6,
          },
          "payment": {
            "total": 1114,
            "received_payment_status": "Partially Paid",
            "paid_amount": 814,
            "status": "Confirmed"
          }
        },
        {
          "product": {
            "id": 24,
            "name": "OneOdio A71 Wired Headphones",
            "slug": "one-odio-a71-wired-headphones-24",
            "brand": "OneOdio",
            "category": "Headphone",
            "price": 49.99,
            "image": img4,
            "hasFreeShipping": true,
            "rating": 3,
            "description": "Omnidirectional detachable boom mic upgrades the headphones into a professional headset for gaming, business, podcasting, and taking calls on the go. Better pick up your voice. Control most electric devices through voice activation or schedule a ride with Uber and order a pizza. OneOdio A71 Wired Headphones voice-controlled device turns any home into a smart device on a smartphone or tablet."
          },
          "date": "12 Nov 2020",
          "buyer": {
            "name": "Grant Wright",
            "avatar": img2,
          },
          "payment": {
            "total": 207,
            "received_payment_status": "Fully Paid",
            "paid_amount": 207,
            "status": "Completed"
          }
        },
        {
          "product": {
            "id": 20,
            "name": "Sony 4K Ultra HD LED TV",
            "slug": "sony-4-k-ultra-hd-led-tv-20",
            "brand": "Apple",
            "category": "Smart TV",
            "price": 7999.99,
            "image": img8,
            "hasFreeShipping": false,
            "rating": 5,
            "description": "Sony 4K Ultra HD LED TV has 4K HDR Support. The TV provides clear visuals and provides distinct sound quality and an immersive experience. This TV has Yes HDMI ports & Yes USB ports. Connectivity options included are HDMI. You can connect various gadgets such as your laptop using the HDMI port. The TV comes with a 1 Year warranty."
          },
          "date": "19 Apr 2021",
          "buyer": {
            "name": "Amanda Sanchez",
            "avatar": img2,
          },
          "payment": {
            "total": 1119,
            "received_payment_status": "Fully Paid",
            "paid_amount": 1119,
            "status": "Completed"
          }
        },
        {
          "product": {
            "id": 23,
            "name": "Apple - MacBook Air®",
            "slug": "apple-mac-book-air-latest-model-13-3-display-silver-23",
            "brand": "Apple",
            "category": "Mac",
            "price": 999.99,
            "image": img5,
            "hasFreeShipping": false,
            "rating": 4,
            "description": "MacBook Air is a thin, lightweight laptop from Apple. MacBook Air features up to 8GB of memory, a fifth-generation Intel Core processor, Thunderbolt 2, great built-in apps, and all-day battery life. Its thin, light, and durable enough to take everywhere you go and powerful enough to do everything once you get there, better."
          },
          "date": "25 Dec 2020",
          "buyer": {
            "name": "Kathy Estrada",
            "avatar": img2,
          },
          "payment": {
            "total": 1221,
            "received_payment_status": "Partially Paid",
            "paid_amount": 1025,
            "status": "Confirmed"
          }
        },
        {
          "product": {
            "id": 8,
            "name": "PlayStation 4 Console",
            "slug": "play-station-4-console-8",
            "description": "All the greatest, games, TV, music, and more. Connect with your friends to broadcast and celebrate your epic moments at the press of the Share button to Twitch, YouTube, Facebook, and Twitter.",
            "brand": "Sony",
            "category": "Gaming",
            "price": 339.95,
            "image": img20,
            "hasFreeShipping": false,
            "rating": 4
          },
          "date": "27 Mar 2021",
          "buyer": {
            "name": "Colleen Taylor",
            "avatar": img2,
          },
          "payment": {
            "total": 1143,
            "received_payment_status": "Partially Paid",
            "paid_amount": 543,
            "status": "Confirmed"
          }
        },
        {
          "product": {
            "id": 5,
            "name": "Canon EOS 80D DSLR Camera",
            "slug": "canon-eos-80d-dslr-camera-5",
            "brand": "Canon",
            "category": "Camera",
            "price": 799.99,
            "image": img18,
            "hasFreeShipping": true,
            "rating": 5,
            "description": "Focus with Precision Whether raising your game to SLR level photography or having fun with a feature-rich, versatile SLR you can use pretty much anywhere, the EOS 80D camera is your answer. It features an impressive 45-point all cross-type AF system that provides high-speed, highly precise AF in virtually any kind."
          },
          "date": "15 Jul 2021",
          "buyer": {
            "name": "Ryan Davis",
            "avatar": img3,
          },
          "payment": {
            "total": 804,
            "received_payment_status": "Fully Paid",
            "paid_amount": 804,
            "status": "Completed"
          }
        },
      ]
    }
  },
  methods: {
    categoryIconFilter
  }
}
</script>
