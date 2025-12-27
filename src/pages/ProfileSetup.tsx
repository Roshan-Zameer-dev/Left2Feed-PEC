// import React, { useState, useEffect, FC, PropsWithChildren, Suspense, lazy } from 'react';

// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   useMapEvents,
//   useMap, // CHANGE: Imported the missing useMap hook
// } from 'react-leaflet';
// import { GeoSearchControl, OpenStreetMapProvider } from 'leaflet-geosearch';
// import L from 'leaflet';
// import 'leaflet-geosearch/dist/geosearch.css';
// import 'leaflet/dist/leaflet.css';

// import {
//   User,
//   Building,
//   Phone,
//   MapPin,
//   Camera,
//   Upload,
//   Target,
//   CheckCircle,
// } from 'lucide-react';
// import {
//   ref,
//   uploadBytes,
//   getDownloadURL,
// } from 'firebase/storage';
// import { storage } from '../lib/firebase';

// // --- Asset Imports for Vite ---
// // CHANGE: Replaced 'require' with 'import' for Vite compatibility
// import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
// import markerIcon from 'leaflet/dist/images/marker-icon.png';
// import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// // --- Type Definitions ---
// // CHANGE: Defined a reusable type for the user profile to avoid 'any'
// type UserProfile = {
//   id: string;
//   name: string;
//   phone: string;
//   email: string;
//   role: 'receiver' | 'donor';
//   organizationName?: string;
//   category?: string;
//   location: {
//     address: string;
//     coordinates: { lat: number; lng: number };
//   } | null;
//   profilePicture: string;
//   documents: string[];
// };

// // --- Leaflet Icon Fix ---
// // This is a common fix for an issue where Leaflet's default marker icons don't appear correctly.
// delete (L.Icon.Default.prototype as any)._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: markerIcon2x,
//   iconUrl: markerIcon,
//   shadowUrl: markerShadow,
// });

// // --- Mocked Dependencies to Resolve Errors ---

// import { useNavigate } from 'react-router-dom';

// import { useAuth } from '../contexts/AuthContext';



// // --- Placeholder Components ---

// const Button: FC<
//   PropsWithChildren<
//     React.ButtonHTMLAttributes<HTMLButtonElement> & {
//       variant?: 'primary' | 'outline';
//       isLoading?: boolean;
//       loadingText?: string;
//     }
//   >
// > = ({
//   children,
//   variant = 'primary',
//   isLoading = false,
//   loadingText = 'Loading...',
//   ...props
// }) => {
//   const baseClasses =
//     'px-4 py-2 rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center';
//   const variantClasses = {
//     primary:
//       'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500',
//     outline:
//       'bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-700 focus:ring-primary-500',
//   };
//   return (
//     <button
//       className={`${baseClasses} ${variantClasses[variant]}`}
//       disabled={isLoading || props.disabled}
//       {...props}>
//       {isLoading ? (
//         <>
//           <svg
//             className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
//             xmlns="http://www.w3.org/2000/svg"
//             fill="none"
//             viewBox="0 0 24 24">
//             <circle
//               className="opacity-25"
//               cx="12"
//               cy="12"
//               r="10"
//               stroke="currentColor"
//               strokeWidth="4"></circle>
//             <path
//               className="opacity-75"
//               fill="currentColor"
//               d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//           </svg>
//           {loadingText}
//         </>
//       ) : (
//         children
//       )}
//     </button>
//   );
// };

// const FormField: FC<
//   PropsWithChildren<{ label: string; required?: boolean; helpText?: string }>
// > = ({ label, required, helpText, children }) => (
//   <div>
//     <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
//       {label} {required && <span className="text-red-500">*</span>}
//     </label>
//     {children}
//     {helpText && (
//       <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
//         {helpText}
//       </p>
//     )}
//   </div>
// );

// // --- Location Picker Components ---

// const LocationMarker: FC<{
//   position: L.LatLngExpression;
//   setPosition: (position: L.LatLng) => void;
// }> = ({ position, setPosition }) => {
//   const map = useMapEvents({
//     click(e) {
//       setPosition(e.latlng);
//       map.flyTo(e.latlng, map.getZoom());
//     },
//   });

//   return <Marker position={position}></Marker>;
// };

// const SearchField: FC<{
//   onLocationFound: (latlng: L.LatLng) => void;
// }> = ({ onLocationFound }) => {
//   const map = useMap(); // This hook now works because it's imported

//   useEffect(() => {
//     const provider = new OpenStreetMapProvider();

//     const searchControl = new (GeoSearchControl as any)({
//       provider,
//       style: 'bar',
//       showMarker: false,
//       showPopup: false,
//       autoClose: true,
//       retainZoomLevel: false,
//       animateZoom: true,
//       keepResult: true,
//     });

//     map.addControl(searchControl);
//     map.on('geosearch/showlocation', (result: any) => {
//       onLocationFound(new L.LatLng(result.location.y, result.location.x));
//     });

//     return () => {
//       map.removeControl(searchControl);
//     };
//   }, [map, onLocationFound]);

//   return null;
// };

// // --- Dynamically Imported Location Picker ---
// // This ensures the component is only rendered on the client-side, preventing SSR-related errors.
// import GoogleMapsLocationPicker from '../components/GoogleMapsLocationPicker';

// // --- Main ProfileSetup Component ---

// const ProfileSetup: React.FC = () => {
//   const { user, updateProfile, isLoading } = useAuth();
//   const navigate = useNavigate();

//   useEffect(() => {
//     console.log('User object in ProfileSetup:', user);
//   }, [user]);

//   useEffect(() => {
//     if (user?.profileComplete) {
//       navigate('/dashboard');
//     }
//   }, [user, navigate]);

//   const [formData, setFormData] = useState({
//     name: user?.name || '',
//     phone: user?.phone || '',
//     email: user?.email || '',
//     organizationName: user?.organizationName || '',
//     category: user?.category || '',
//     location: user?.location || {
//       address: 'Coimbatore, Tamil Nadu, India',
//       coordinates: { lat: 11.0168, lng: 76.9558 },
//     },
//     profilePicture: null as File | null,
//     documents: [] as File[],
//   });

//   const [step, setStep] = useState(1);
//   const [isCompleted, setIsCompleted] = useState(false);
//   const totalSteps = user?.role === 'receiver' ? 3 : 2;

//   const categories = [
//     { value: 'ngo', label: 'NGO', icon: '🤝' },
//     { value: 'orphanage', label: 'Orphanage', icon: '👶' },
//     { value: 'old-age-home', label: 'Old Age Home', icon: '👴' },
//     { value: 'shelter', label: 'Shelter', icon: '🏠' },
//     { value: 'volunteer-group', label: 'Volunteer Group', icon: '👥' },
//     { value: 'community-kitchen', label: 'Community Kitchen', icon: '🍽️' },
//   ];

//   const handleLocationSelect = (location: { lat: number; lng: number; address: string }) => {
//     setFormData((prev) => ({ ...prev, location: { address: location.address, coordinates: { lat: location.lat, lng: location.lng } } }));
//   };

//   const handleFileUpload = (
//     files: FileList | null,
//     type: 'profile' | 'documents'
//   ) => {
//     if (!files) return;

//     if (type === 'profile') {
//       setFormData((prev) => ({ ...prev, profilePicture: files[0] }));
//     } else {
//       setFormData((prev) => ({
//         ...prev,
//         documents: [...prev.documents, ...Array.from(files)],
//       }));
//     }
//   };

//   const handleSubmit = async () => {
//     if (!user) {
//       console.error('User is not authenticated.');
//       return;
//     }

//     try {
//       let profilePictureUrl = user.profilePicture || '';
//       let documentUrls: string[] = user.documents || [];

//       if (formData.profilePicture) {
//         const file = formData.profilePicture;
//         const storageRef = ref(
//           storage,
//           `profile_pictures/${user.id}/${file.name}`
//         );
//         const snapshot = await uploadBytes(storageRef, file);
//         profilePictureUrl = await getDownloadURL(snapshot.ref);
//       }

//       if (formData.documents.length > 0) {
//         const uploadPromises = formData.documents.map((file) => {
//           const docRef = ref(storage, `documents/${user.id}/${file.name}`);
//           return uploadBytes(docRef, file).then((snapshot) =>
//             getDownloadURL(snapshot.ref)
//           );
//         });
//         documentUrls = await Promise.all(uploadPromises);
//       }

//       const profileData: Partial<UserProfile> = {
//         name: formData.name,
//         phone: formData.phone,
//         organizationName: formData.organizationName || undefined,
//         category: formData.category || undefined,
//         location: formData.location,
//         profilePicture: profilePictureUrl || undefined,
//         documents: documentUrls.length > 0 ? documentUrls : undefined,
//       };

//       await updateProfile(profileData);
//       setIsCompleted(true);
//     } catch (error) {
//       console.error('Profile setup failed:', error);
//     }
//   };

//   const nextStep = () => {
//     if (step < totalSteps) {
//       setStep(step + 1);
//     } else {
//       handleSubmit();
//     }
//   };

//   const prevStep = () => {
//     if (step > 1) {
//       setStep(step - 1);
//     }
//   };

//   return (
//     <div className="min-h-screen pt-16 bg-gray-50 dark:bg-gray-900">
//       <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
//           {isCompleted ? (
//             <div className="p-8 text-center flex flex-col items-center animate-fade-in">
//               <CheckCircle className="h-16 w-16 text-primary-500 mb-4" />
//               <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
//                 Profile Setup Complete!
//               </h1>
//               <p className="text-gray-600 dark:text-gray-300 mt-2 mb-6">
//                 Thank you, {formData.name}. Your profile has been saved
//                 successfully.
//               </p>
//               <Button variant="primary" onClick={() => navigate('/dashboard')}>
//                 Go to Dashboard
//               </Button>
//             </div>
//           ) : (
//             <>
//               <div className="p-6 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
//                 <h1 className="text-2xl font-bold mb-2">
//                   Complete Your Profile
//                 </h1>
//                 <p className="text-primary-100">
//                   Help us personalize your Left2Feed experience
//                 </p>
//                 <div className="mt-4">
//                   <div className="flex justify-between text-sm mb-2">
//                     <span>
//                       Step {step} of {totalSteps}
//                     </span>
//                     <span>
//                       {Math.round((step / totalSteps) * 100)}% Complete
//                     </span>
//                   </div>
//                   <div className="w-full bg-primary-700 bg-opacity-50 rounded-full h-2">
//                     <div
//                       className="bg-white rounded-full h-2 transition-all duration-300"
//                       style={{ width: `${(step / totalSteps) * 100}%` }}></div>
//                   </div>
//                 </div>
//               </div>

//               <div className="p-6">
//                 {step === 1 && (
//                   <div className="space-y-6 animate-fade-in">
//                     <div className="text-center mb-6">
//                       <Target className="h-12 w-12 text-primary-600 mx-auto mb-4" />
//                       <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
//                         Basic Information
//                       </h2>
//                       <p className="text-gray-600 dark:text-gray-300">
//                         Tell us about yourself
//                       </p>
//                     </div>

//                     <FormField label="Full Name" required>
//                       <div className="relative">
//                         <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
//                         <input
//                           type="text"
//                           value={formData.name}
//                           onChange={(e) =>
//                             setFormData((prev) => ({
//                               ...prev,
//                               name: e.target.value,
//                             }))
//                           }
//                           placeholder="Enter your full name"
//                           className="w-full pl-10 p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
//                           required
//                         />
//                       </div>
//                     </FormField>

//                     <FormField label="Phone Number" required>
//                       <div className="relative">
//                         <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
//                         <input
//                           type="tel"
//                           value={formData.phone}
//                           onChange={(e) =>
//                             setFormData((prev) => ({
//                               ...prev,
//                               phone: e.target.value,
//                             }))
//                           }
//                           placeholder="+91 98765 43210"
//                           className="w-full pl-10 p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
//                           required
//                         />
//                       </div>
//                     </FormField>

//                     <FormField
//                       label="Profile Picture"
//                       helpText="Optional - helps build trust in the community">
//                       <div className="flex items-center space-x-4">
//                         <div className="w-20 h-20 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center overflow-hidden">
//                           {formData.profilePicture ? (
//                             <img
//                               src={URL.createObjectURL(formData.profilePicture)}
//                               alt="Profile"
//                               className="w-full h-full object-cover"
//                             />
//                           ) : (
//                             <Camera className="h-8 w-8 text-gray-400" />
//                           )}
//                         </div>
//                         <div>
//                           <input
//                             type="file"
//                             accept="image/*"
//                             onChange={(e) =>
//                               handleFileUpload(e.target.files, 'profile')
//                             }
//                             className="hidden"
//                             id="profile-upload"
//                           />
//                           <label
//                             htmlFor="profile-upload"
//                             className="cursor-pointer bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
//                             Choose Photo
//                           </label>
//                         </div>
//                       </div>
//                     </FormField>
//                   </div>
//                 )}

//                 {step === 2 && (
//                   <div className="space-y-6 animate-fade-in">
//                     <div className="text-center mb-6">
//                       <MapPin className="h-12 w-12 text-primary-600 mx-auto mb-4" />
//                       <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
//                         Your Location
//                       </h2>
//                       <p className="text-gray-600 dark:text-gray-300">
//                         Help us connect you with nearby opportunities
//                       </p>
//                     </div>
//                     {/* Conditionally render LocationPicker only when formData.location is not null */}
//                                         <GoogleMapsLocationPicker onLocationSelect={handleLocationSelect} />
//                   </div>
//                 )}

//                 {step === 3 && user?.role === 'receiver' && (
//                   <div className="space-y-6 animate-fade-in">
//                     <div className="text-center mb-6">
//                       <Building className="h-12 w-12 text-primary-600 mx-auto mb-4" />
//                       <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
//                         Organization Details
//                       </h2>
//                       <p className="text-gray-600 dark:text-gray-300">
//                         Help us verify your organization
//                       </p>
//                     </div>

//                     <FormField label="Organization Name" required>
//                       <input
//                         type="text"
//                         value={formData.organizationName}
//                         onChange={(e) =>
//                           setFormData((prev) => ({
//                             ...prev,
//                             organizationName: e.target.value,
//                           }))
//                         }
//                         placeholder="Enter organization name"
//                         className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
//                         required
//                       />
//                     </FormField>

//                     <FormField label="Organization Category" required>
//                       <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//                         {categories.map((category) => (
//                           <button
//                             key={category.value}
//                             type="button"
//                             onClick={() =>
//                               setFormData((prev) => ({
//                                 ...prev,
//                                 category: category.value,
//                               }))
//                             }
//                             className={`p-3 rounded-lg border-2 transition-colors duration-200 ${
//                               formData.category === category.value
//                                 ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
//                                 : 'border-gray-300 dark:border-gray-600 hover:border-primary-300'
//                             }`}>
//                             <div className="text-center">
//                               <div className="text-xl mb-1">
//                                 {category.icon}
//                               </div>
//                               <div className="text-sm font-medium">
//                                 {category.label}
//                               </div>
//                             </div>
//                           </button>
//                         ))}
//                       </div>
//                     </FormField>

//                     <FormField
//                       label="Verification Documents"
//                       helpText="e.g., Registration certificate, tax exemption, etc.">
//                       <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
//                         <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
//                         <p className="text-gray-500 dark:text-gray-400 mb-2">
//                           Click to upload or drag & drop
//                         </p>
//                         <input
//                           type="file"
//                           multiple
//                           accept=".pdf,.jpg,.jpeg,.png"
//                           onChange={(e) =>
//                             handleFileUpload(e.target.files, 'documents')
//                           }
//                           className="hidden"
//                           id="documents-upload"
//                         />
//                         <label
//                           htmlFor="documents-upload"
//                           className="cursor-pointer text-primary-600 hover:text-primary-700 font-medium">
//                           Choose Files
//                         </label>

//                         {formData.documents.length > 0 && (
//                           <div className="mt-4 text-left space-y-2">
//                             <h4 className="font-semibold text-sm">
//                               Selected files:
//                             </h4>
//                             {formData.documents.map((file, index) => (
//                               <div
//                                 key={index}
//                                 className="text-sm text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 p-2 rounded">
//                                 📄 {file.name}
//                               </div>
//                             ))}
//                           </div>
//                         )}
//                       </div>
//                     </FormField>
//                   </div>
//                 )}

//                 <div className="flex justify-between mt-8">
//                   <Button
//                     onClick={prevStep}
//                     variant="outline"
//                     disabled={step === 1}>
//                     Previous
//                   </Button>

//                   <Button
//                     onClick={nextStep}
//                     variant="primary"
//                     isLoading={isLoading}
//                     loadingText={
//                       step === totalSteps ? 'Finishing...' : 'Saving...'
//                     }>
//                     {step === totalSteps ? 'Complete Setup' : 'Next'}
//                   </Button>
//                 </div>
//               </div>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfileSetup;
