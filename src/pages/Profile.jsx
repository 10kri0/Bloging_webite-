import { Bell, Save, Upload } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import SEO from '../components/SEO';
import { useAuth } from '../context/AuthContext';
import { updateUserProfile, uploadAvatar } from '../services/userService';
import { DEFAULT_AVATAR } from '../utils/constants';

export default function Profile() {
  const { currentUser, profile } = useAuth();
  const [form, setForm] = useState({
    displayName: profile?.displayName || currentUser.displayName || '',
    bio: profile?.bio || '',
    photoURL: profile?.photoURL || currentUser.photoURL || DEFAULT_AVATAR,
  });
  const [saving, setSaving] = useState(false);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleAvatar(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setSaving(true);
    try {
      const photoURL = await uploadAvatar(currentUser.uid, file);
      setForm((current) => ({ ...current, photoURL }));
      await updateUserProfile(currentUser.uid, { photoURL });
      toast.success('Avatar updated');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    try {
      await updateUserProfile(currentUser.uid, form);
      toast.success('Profile saved');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function enableNotifications() {
    if (!('Notification' in window)) {
      toast.error('Push notifications are not supported in this browser');
      return;
    }
    const permission = await Notification.requestPermission();
    toast(permission === 'granted' ? 'Notifications enabled' : 'Notifications blocked');
  }

  return (
    <section className="container-shell max-w-3xl py-10">
      <SEO title="Profile" description="Manage your letsknowtrue profile." />
      <h1 className="font-serif text-4xl font-bold">Profile</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-300">Update your public writer identity and reader preferences.</p>

      <form onSubmit={handleSubmit} className="mt-8 card p-6">
        <div className="flex flex-wrap items-center gap-5">
          <img src={form.photoURL || DEFAULT_AVATAR} alt={form.displayName} className="h-24 w-24 rounded-full object-cover" />
          <label className="btn-secondary cursor-pointer">
            <Upload size={17} />
            Upload avatar
            <input type="file" accept="image/*" className="hidden" onChange={handleAvatar} />
          </label>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <label className="label" htmlFor="displayName">
              Display name
            </label>
            <input id="displayName" name="displayName" className="input mt-2" value={form.displayName} onChange={updateField} />
          </div>
          <div>
            <label className="label" htmlFor="bio">
              Bio
            </label>
            <textarea id="bio" name="bio" className="input mt-2 min-h-32" value={form.bio} onChange={updateField} placeholder="Tell readers what you write about" />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="submit" className="btn-primary" disabled={saving}>
            <Save size={17} />
            {saving ? 'Saving...' : 'Save profile'}
          </button>
          <button type="button" className="btn-secondary" onClick={enableNotifications}>
            <Bell size={17} />
            Enable notifications
          </button>
        </div>
      </form>
    </section>
  );
}
