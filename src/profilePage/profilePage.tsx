import React, { useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import './ProfilePage.css';

import ProfileBanner from './ProfileBanner';
import TopPicksRow from './TopPicksRow';
import ContinueWatching from './ContinueWatching';
import { getProfileConfig, normalizeProfile, saveActiveProfile } from '../profiles';

export type { ProfileType } from '../profiles';

const ProfilePage: React.FC = () => {
  const location = useLocation();
  const { profileName } = useParams<{ profileName: string }>();
  const normalizedProfile = normalizeProfile(profileName);

  // Fall back to the profile's own GIF so a refresh or shared link keeps the right background.
  const backgroundGif = location.state?.backgroundGif || getProfileConfig(normalizedProfile).backgroundGif;

  useEffect(() => {
    saveActiveProfile(normalizedProfile);
  }, [normalizedProfile]);

  return (
    <>
      <div
        className="profile-page"
        style={{ backgroundImage: `url(${backgroundGif})` }}
      >
        <ProfileBanner />
      </div>
      <TopPicksRow profile={normalizedProfile} />
      <ContinueWatching profile={normalizedProfile} />
    </>
  );
};

export default ProfilePage;
