const Profile = require('../models/profileModel');

const notFound = (res) => res.status(404).json({ error: 'Profile not fount'});
const pick = ({ name, email, title, bio }) => ({ name, email, title, bio });

exports.getProfiles = (req, res) => res.status(200).json(Profile.getAll());

exports.getProfile = (req, res) => {
    const profile = Profile.getById(Number(req.params.id));
    if (!profile) return notFound(res);
    res.json(profile);
};

exports.createProfile = (req, res) => {
    res.status(201).json(Profile.create(pick(req.body)));
};

exports.updateProfile = (req, res) => {
    const profile = Profile.update(Number(req.params.id), pick(req.body));
    if (!profile) return notFound(res);
    res.json(profile);
};

exports.deleteProfile = (req, res) => {
    if (!Profile.remove(Number(req.params.id))) return notFound(res);
    res.json({ message: 'Profile deleted'});
}