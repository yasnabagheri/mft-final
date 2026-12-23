import axios from "axios";
import stickyHeader from "./modules/stickyHeader.js";
import mobileNavigation from "./modules/mobileNavigation.js";
import backToTop from "./modules/backToTop.js";
import countdownTimer from "./modules/countdownTimer.js";
import { updatePlaceholders } from "./modules/responsivePlaceholder.js";

const getCreatorById = function (creators, id) {
  return creators.find((creator) => creator.id === id);
};

const renderCollection = function (collection, creator) {
  const cardHTML = `
    <div class="flex flex-col gap-3.75">
      <div class="grid w-82.5 grid-cols-3 gap-3.75">
        <img
          src="${collection.images[0]}"
          alt="${collection.name}"
          class="col-span-3 h-82.5 w-full rounded-[20px] object-cover"
        />

        <div class="w-full overflow-hidden">
          <img
            src="${collection.images[1]}"
            alt="${collection.name}"
            class="h-full w-full rounded-[20px] object-cover"
          />
        </div>

        <div class="w-full overflow-hidden rounded-lg">
          <img
            src="${collection.images[2]}"
            alt="${collection.name}"
            class="h-full w-full rounded-[20px] object-cover"
          />
        </div>

        <div
          class="bg-primary flex w-full items-center justify-center overflow-hidden rounded-[20px] px-3.75 py-8"
        >
          <h5 class="font-space text-center text-[22px] font-bold text-white">
            ${collection.total_items}+
          </h5>
        </div>
      </div>

      <div class="flex flex-col gap-2.5 text-white">
        <h5 class="font-main text-[22px] font-semibold whitespace-nowrap">
          ${collection.name}
        </h5>

        <div class="flex gap-3">
          <img
            src="${creator.image}"
            alt="${creator.name}"
            class="w-6 rounded-xl"
          />
          <span class="font-main text-base font-normal">${creator.name}</span>
        </div>
      </div>
    </div>
  `;

  document
    .querySelector("#collections-container")
    .insertAdjacentHTML("beforeend", cardHTML);
};
const renderCreator = function (creator) {
  const cardHTML = `
    <article
      class="bg-background-secondary relative flex items-center gap-5 rounded-[20px] p-5 lg:flex-col"
    >
      <span
        class="bg-background text-text-secondary font-space absolute top-3 left-3 flex h-7.5 w-7.5 items-center justify-center rounded-full text-base font-normal lg:top-5 lg:left-5"
      >
        ${creator.id}
      </span>

      <img
        src="${creator.image}"
        alt="${creator.name}"
        class="h-15 w-15 rounded-full object-cover lg:h-30 lg:w-30"
      />

      <div
        class="flex flex-col items-start gap-1.25 text-white lg:items-center"
      >
        <h5 class="font-main text-center text-[22px] font-semibold">
          ${creator.name}
        </h5>

        <p class="flex gap-2.5">
          <span class="font-main text-text-secondary text-base font-normal">
            Total Sales:
          </span>

          <span class="font-space text-base font-normal text-white opacity-85">
            ${creator.total_sales} ${creator.currency}
          </span>
        </p>
      </div>
    </article>
  `;

  document
    .querySelector("#creators-container")
    .insertAdjacentHTML("beforeend", cardHTML);
};
const renderCategory = function (category) {
  const cardHTML = `
    <article
      class="bg-background-secondary overflow-hidden rounded-[20px]"
    >
      <div class="relative h-35.5 w-full md:h-35.5 lg:h-60">
        <img
          src="${category.image}"
          alt="${category.name}"
          class="h-full w-full object-cover"
        />

        <div
          class="absolute inset-0 bg-white/10 backdrop-blur-[7px]"
        ></div>

        <img
          src="${category.icon}"
          alt=""
          class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        />
      </div>

      <div class="px-7.5 py-5">
        <h5 class="font-main text-base font-semibold lg:text-[22px]">
          ${category.name}
        </h5>
      </div>
    </article>
  `;

  document
    .querySelector("#categories-container")
    .insertAdjacentHTML("beforeend", cardHTML);
};
const renderNFT = function (nft, creator) {
  const cardHTML = `
    <article
      class="bg-background-secondary flex w-82.5 flex-col rounded-[20px] transition-all duration-300 ease-out"
    >
      <img
        src="${nft.image}"
        alt="${nft.name}"
        class="object-cover  rounded-t-[20px]"
      />

      <div
        class="flex flex-col items-start gap-6.25 px-7.5 py-5 text-white"
      >
        <div class="flex flex-col gap-1.25">
          <h5 class="font-main text-[22px] font-semibold">
            ${nft.name}
          </h5>

          <div class="flex gap-3">
            <img
              src="${creator.image}"
              alt="${creator.name}"
              class="w-6 rounded-full"
            />
            <span class="font-space text-base font-normal">
              ${creator.name}
            </span>
          </div>
        </div>

        <div class="flex w-full justify-between">
          <div class="flex flex-col gap-2">
            <span class="font-space text-text-secondary text-xs font-normal">
              Price
            </span>
            <span class="font-space text-base font-normal">
              ${nft.price.amount} ${nft.price.currency}
            </span>
          </div>

          <div class="flex flex-col items-end gap-2">
            <span class="font-space text-text-secondary text-xs font-normal">
              Highest Bid
            </span>
            <span class="font-space text-base font-normal">
              ${nft.highest_bid.amount} ${nft.highest_bid.currency}
            </span>
          </div>
        </div>
      </div>
    </article>
  `;

  document
    .querySelector("#nfts-container")
    .insertAdjacentHTML("beforeend", cardHTML);
};

const renderAllCollections = function (collections, creators) {
  collections.forEach((collection) => {
    const creator = getCreatorById(creators, collection.creator_id);
    renderCollection(collection, creator);
  });
};

const renderAllCreators = function (creators) {
  creators.forEach((creator) => {
    renderCreator(creator);
  });
};

const renderAllCategories = function (categories) {
  categories.forEach((category) => {
    renderCategory(category);
  });
};

const renderAllNFTs = function (nfts, creators) {
  nfts.forEach((nft) => {
    const creator = getCreatorById(creators, nft.creator_id);
    renderNFT(nft, creator);
  });
};

const fetchData = async function () {
  try {
    const response = await axios.get(
      "https://raw.githubusercontent.com/mmhz23/mft-final/refs/heads/main/public/assets/data/data.json",
    );

    const collections = response.data.collections;
    const creators = response.data.creators;
    const categories = response.data.categories;
    const nfts = response.data.nfts;

    renderAllCollections(collections, creators);
    renderAllCreators(creators);
    renderAllCategories(categories);
    renderAllNFTs(nfts, creators);
  } catch (error) {
    console.error("Failed to fetch data:", error.message);
  }
};
fetchData();

stickyHeader();
mobileNavigation();
backToTop();
countdownTimer();
updatePlaceholders();

window.addEventListener("resize", updatePlaceholders);
