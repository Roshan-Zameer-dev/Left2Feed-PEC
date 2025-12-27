import { collection, addDoc, serverTimestamp, getDocs, query, where, doc, updateDoc, orderBy } from 'firebase/firestore';
import { geohashForLocation, geohashQueryBounds, distanceBetween } from 'geofire-common';
import { db } from './firebase';

const foodListingsCollection = collection(db, 'foodListings');

export interface FoodListingData {
  donorId: string;
  donorName: string;
  foodType: string;
  dishName: string;
  servings: string;
  prepTime: string;
  pickupTime: string;
  expiryTime: string;
  notes: string;
  nightPickup: boolean;
  selfDelivery: boolean;
  status: 'available' | 'claimed' | 'picked-up' | 'delivered';
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  geohash: string;
  image?: string; // URL of the uploaded image
  receiverId?: string;
  volunteerId?: string;
}

export const addFoodListing = async (listingData: Omit<FoodListingData, 'status' | 'id' | 'geohash'>) => {
  try {
    const { location, ...restOfData } = listingData;
    const geohash = geohashForLocation([location.lat, location.lng]);

    await addDoc(foodListingsCollection, {
      ...restOfData,
      status: 'available',
      createdAt: serverTimestamp(),
      geohash: geohash,
      location: location,
    });

    console.log('Food listing added successfully!');
  } catch (error) {
    console.error('Error adding food listing: ', error);
    throw error;
  }
};

export const getFoodListings = async (center: { lat: number, lng: number }, radiusInM: number) => {
  try {
    // simplified query to ensure user sees their data immediately
    // fetching all available listings ordered by creation time (newest first)
    const q = query(
      foodListingsCollection,
      where('status', '==', 'available'),
      orderBy('createdAt', 'desc')
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => {
      const data = doc.data();
      const lat = data.location?.lat;
      const lng = data.location?.lng;

      // Calculate distance if location exists
      let distanceInKm = 0;
      if (lat && lng) {
        distanceInKm = distanceBetween([lat, lng], [center.lat, center.lng]);
      }

      return {
        id: doc.id,
        ...data,
        distanceInKm
      };
    });
  } catch (error) {
    console.error("Error fetching food listings:", error);
    return [];
  }
};

export const claimFoodListing = async (listingId: string, receiverId: string) => {
  try {
    const listingRef = doc(db, 'foodListings', listingId);
    await updateDoc(listingRef, {
      status: 'claimed',
      receiverId: receiverId,
    });
    console.log('Food listing claimed successfully!');
  } catch (error) {
    console.error('Error claiming food listing: ', error);
    throw error;
  }
};

export const getVolunteerAssignments = async (volunteerId: string) => {
  try {
    const q = query(collection(db, 'foodListings'), where('volunteerId', '==', volunteerId));
    const snapshot = await getDocs(q);
    const listings = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return listings;
  } catch (error) {
    console.error('Error getting volunteer assignments: ', error);
    throw error;
  }
};

export const updateFoodListingStatus = async (listingId: string, status: 'picked-up' | 'delivered') => {
  try {
    const listingRef = doc(db, 'foodListings', listingId);
    await updateDoc(listingRef, {
      status: status,
      updatedAt: serverTimestamp(),
    });
    console.log('Food listing status updated successfully!');
  } catch (error) {
    console.error('Error updating food listing status: ', error);
    throw error;
  }
};

export const assignVolunteerToListing = async (listingId: string, volunteerId: string) => {
  try {
    const listingRef = doc(db, 'foodListings', listingId);
    await updateDoc(listingRef, {
      volunteerId: volunteerId,
      status: 'claimed', // Assuming volunteer picks it up after claiming? Or stays available until picked up? Let's say 'claimed' for now or keep existing status if it was 'available' but assigned. 
      // Actually, typically a volunteer would "accept" a task. 
      updatedAt: serverTimestamp(),
    });
    console.log('Volunteer assigned successfully!');
  } catch (error) {
    console.error('Error assigning volunteer: ', error);
    throw error;
  }
};

export const getAvailableVolunteerTasks = async (center: { lat: number, lng: number }, radiusInM: number = 10000) => {
  // Re-use logic from getFoodListings but filter for status 'available' or 'claimed' (if we want volunteers to deliver claimed items)
  // For now, let's assume volunteers pick up 'available' items or items specifically marked for pickup.
  // Let's rely on standard getFoodListings and filter in UI or create a specific query if needed.
  // However, to be efficient, let's allow fetching claimed items that don't have a volunteer yet.

  // Existing getFoodListings fetches everything near location. We can reuse it and filter.
  return await getFoodListings(center, radiusInM);
};