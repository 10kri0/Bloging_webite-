export function getFirebaseErrorMessage(error) {
  const code = error?.code || '';

  const messages = {
    'permission-denied': 'Firebase denied this action. Deploy Firestore/Storage rules and make sure you are logged in.',
    'unauthenticated': 'Please log in again before saving.',
    'failed-precondition': 'Firebase needs an index or project setting. Check the Firebase console message.',
    'storage/unauthorized': 'Firebase Storage denied the image upload. Deploy storage rules or choose another image.',
    'storage/quota-exceeded': 'Firebase Storage quota is exceeded. Remove the thumbnail or upgrade/clean the Storage bucket.',
    'storage/canceled': 'Image upload was cancelled.',
    'storage/unknown': 'Image upload failed. Try a smaller image.',
    'auth/invalid-credential': 'Email or password is incorrect.',
    'auth/user-not-found': 'No account exists for this email.',
    'auth/wrong-password': 'Email or password is incorrect.',
    'auth/email-already-in-use': 'An account already exists for this email.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/operation-not-allowed': 'This sign-in method is disabled. Enable Email/Password and Google in Firebase Authentication.',
    'auth/popup-closed-by-user': 'Google sign-in was closed before it finished.',
    'auth/unauthorized-domain': 'Add localhost to Firebase Authentication authorized domains.',
    'auth/network-request-failed': 'Network request failed. Disable blockers/VPN for Firebase domains and retry.',
    'auth/invalid-phone-number': 'Enter a valid phone number in international format, like +919876543210.',
    'auth/missing-phone-number': 'Enter your phone number before requesting OTP.',
    'auth/too-many-requests': 'Too many attempts. Wait a few minutes and try again.',
    'auth/quota-exceeded': 'Firebase SMS quota is exceeded for this project.',
    'auth/captcha-check-failed': 'reCAPTCHA failed. Disable blockers for localhost and try again.',
    'auth/invalid-verification-code': 'The OTP code is incorrect or expired.',
    'auth/code-expired': 'The OTP expired. Request a new one.',
  };

  if (messages[code]) return messages[code];
  if (error?.message?.includes('Missing or insufficient permissions')) {
    return 'Missing Firebase permissions. Deploy firestore.rules and storage.rules to this project.';
  }

  return error?.message || 'Something went wrong. Please try again.';
}
