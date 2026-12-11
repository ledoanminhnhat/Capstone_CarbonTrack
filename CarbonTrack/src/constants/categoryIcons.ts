import type { IconType } from "react-icons";
import {
  FaCarSide,
  FaMotorcycle,
  FaCar,
  FaBus,
  FaPlane,
  FaUtensils,
  FaCow,
  FaDrumstickBite,
  FaCarrot,
  FaBolt,
  FaPlug,
  FaFire,
  FaDroplet,
  FaBagShopping,
  FaShirt,
  FaMobileScreen,
  FaCouch,
  FaLeaf,
} from "react-icons/fa6";

export const CATEGORY_ICONS: Record<string, IconType> = {
  Transport: FaCarSide,
  Food: FaUtensils,
  Energy: FaBolt,
  Shopping: FaBagShopping,
  Motorbike: FaMotorcycle,
  Car: FaCar,
  Bus: FaBus,
  Plane: FaPlane,
  "Red Meat": FaCow,
  "White Meat": FaDrumstickBite,
  Vegetarian: FaCarrot,
  Electricity: FaPlug,
  Gas: FaFire,
  Water: FaDroplet,
  Clothing: FaShirt,
  Electronics: FaMobileScreen,
  Furniture: FaCouch,
};

export const iconFor = (value: string): IconType => CATEGORY_ICONS[value] ?? FaLeaf;
