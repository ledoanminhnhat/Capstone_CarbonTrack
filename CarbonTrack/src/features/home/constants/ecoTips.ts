// Mẹo giảm phát thải cho thẻ Eco Tip (chữ nằm trong i18n/messages/*/home.ts), mỗi mẹo kèm 1 ảnh Unsplash (miễn phí, có ghi credit).
// Số liệu khớp với hệ số trong backend EmissionService.

export type EcoTipId =
  | "bus"
  | "meatFree"
  | "unplug"
  | "renewable"
  | "secondHand"
  | "shower"
  | "walk"
  | "electronics";

export interface EcoTip {
  /** key bản dịch: home.tips.<id>.title / .text */
  id: EcoTipId;
  photo: {
    id: string;        // phần sau "photo-" trên images.unsplash.com
    author: string;
    pageUrl: string;   // trang ảnh trên Unsplash (để ghi credit)
  };
}

export const ECO_TIPS: EcoTip[] = [
  {
    id: "bus",
    photo: {
      id: "1513836279014-a89f7a76ae86",
      author: "Casey Horner",
      pageUrl: "https://unsplash.com/photos/low-angle-photography-of-trees-at-daytime-4rDCa5hBlCs",
    },
  },
  {
    id: "meatFree",
    photo: {
      id: "1542601906990-b4d3fb778b09",
      author: "Noah Buscher",
      pageUrl: "https://unsplash.com/photos/hands-holding-small-plant-seedling-in-soil-x8ZStukS2PM",
    },
  },
  {
    id: "unplug",
    photo: {
      id: "1594818379496-da1e345b0ded",
      author: "Anders J",
      pageUrl: "https://unsplash.com/photos/white-and-blue-solar-panels-hxUcl0nUsIY",
    },
  },
  {
    id: "renewable",
    photo: {
      id: "1675116731363-c17d957f3444",
      author: "Zac Wolff",
      pageUrl: "https://unsplash.com/photos/a-field-of-green-grass-with-wind-turbines-in-the-background-baXCV2qg9Ew",
    },
  },
  {
    id: "secondHand",
    photo: {
      id: "1679110667877-408593fab0f6",
      author: "Jennifer Delmarre",
      pageUrl: "https://unsplash.com/photos/a-person-holding-a-plant-in-their-hands-IqmuHJF5khU",
    },
  },
  {
    id: "shower",
    photo: {
      id: "1528122819723-9dca3a31295d",
      author: "Tobias Weinhold",
      pageUrl: "https://unsplash.com/photos/person-showing-green-leaf-hXPomXrpUP0",
    },
  },
  {
    id: "walk",
    photo: {
      id: "1440342359743-84fcb8c21f21",
      author: "kazuend",
      pageUrl: "https://unsplash.com/photos/worms-eye-view-of-forest-during-day-time-19SC2oaVZW0",
    },
  },
  {
    id: "electronics",
    photo: {
      id: "1597150899069-efb9c8c6010c",
      author: "Vlad Hilitanu",
      pageUrl: "https://unsplash.com/photos/green-trees-on-the-forest-during-daytime-QqSIuvz94s8",
    },
  },
];

/** Link ảnh đã resize (Unsplash CDN). */
export const tipImageUrl = (id: string, width = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${width}&q=70&auto=format&fit=crop`;

/** UTM theo yêu cầu ghi nguồn của Unsplash. */
export const UNSPLASH_UTM = "?utm_source=carbontrack&utm_medium=referral";
