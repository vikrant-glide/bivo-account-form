import axios from 'axios';
import { ENV } from './env'
const { GOOGLE_MAPS_API_KEY_WEB, GOOGLE_MAPS_API_KEY_ANDROID, GOOGLE_MAPS_API_KEY_IOS } = ENV


export const getStreet = async (query, systemName, country) => {
  const GOOGLE_MAPS_KEY = (systemName.toLowerCase() === 'android') ? GOOGLE_MAPS_API_KEY_ANDROID : GOOGLE_MAPS_API_KEY_IOS
  return await axios.get(
    `https://maps.googleapis.com/maps/api/place/autocomplete/json?types=geocode&key=${GOOGLE_MAPS_KEY}&input=${query}&components=country:${country ? country : "US"}`
    // `https://maps.googleapis.com/maps/api/place/autocomplete/json?types=geocode&key=${Config.GOOGLE_MAPS_API_KEY}&input=${query}&region=US`
  );
};

export const getPlaceInfo = async (placeId, systemName) => {
  const GOOGLE_MAPS_KEY = (systemName.toLowerCase() === 'android') ? GOOGLE_MAPS_API_KEY_ANDROID : GOOGLE_MAPS_API_KEY_IOS
  return await axios.get(
    `https://maps.googleapis.com/maps/api/place/details/json?placeid=${placeId}&key=${GOOGLE_MAPS_KEY}`
    // `https://maps.googleapis.com/maps/api/place/details/json?placeid=${placeId}&key=${Config.GOOGLE_MAPS_API_KEY}`
  );
};
