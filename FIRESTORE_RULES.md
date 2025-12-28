# Firestore Security Rules for Left2Feed

## Copy these rules to Firebase Console → Firestore Database → Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Food Listings Collection
    match /foodListings/{listingId} {
      // Anyone can read available food listings
      allow read: if true;
      
      // Only authenticated users can create listings
      allow create: if request.auth != null;
      
      // Only the donor or admin can update their own listing
      allow update: if request.auth != null && 
        (request.auth.uid == resource.data.donorId || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
      
      // Only the donor or admin can delete
      allow delete: if request.auth != null && 
        (request.auth.uid == resource.data.donorId || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }
    
    // Users Collection
    match /users/{userId} {
      // Users can read their own data
      allow read: if request.auth != null && request.auth.uid == userId;
      
      // Users can create/update their own profile
      allow create, update: if request.auth != null && request.auth.uid == userId;
      
      // Admin can read all users
      allow read: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Volunteer Assignments
    match /volunteerAssignments/{assignmentId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
    }
  }
}
```

## How to Apply

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `left2feed-132c4`
3. Navigate to **Firestore Database** → **Rules**
4. Replace the existing rules with the rules above
5. Click **Publish**

## What These Rules Do

### Food Listings
- ✅ **Read**: Anyone can view available food (even without login)
- ✅ **Create**: Any authenticated user can list food
- ✅ **Update**: Only the donor who created it (or admin) can update
- ✅ **Delete**: Only the donor who created it (or admin) can delete

### Users
- ✅ Users can read/write their own profile
- ✅ Admins can read all user profiles

### Volunteer Assignments
- ✅ Authenticated users can read/create/update assignments

## Testing

After applying these rules:
1. Try listing food (should work if logged in)
2. Check browser console for any permission errors
3. Verify food appears in the feed
