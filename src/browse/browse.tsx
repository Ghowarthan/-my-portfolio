import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProfileCard from '../components/ProfileCard';
import { profiles, ProfileConfig, saveActiveProfile } from '../profiles';
import './browse.css';

const Browse: React.FC = () => {
  const navigate = useNavigate();

  const handleProfileClick = (profile: ProfileConfig) => {
    saveActiveProfile(profile.name);
    navigate(`/profile/${profile.name}`, { state: { profileImage: profile.image, backgroundGif: profile.backgroundGif } });
  };

  return (
    <div className="browse-container">
      <p className='who-is-watching'>Who's Watching?</p>
      <div className="profiles">
        {profiles.map((profile) => (
          <ProfileCard
            key={profile.name}
            name={profile.name}
            image={profile.image}
            onClick={() => handleProfileClick(profile)}
          />
        ))}
      </div>
    </div>
  );
};

export default Browse;
