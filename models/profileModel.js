let profiles =[];
let nextId = 1;

const getAll = () => profiles;
const getById = (id) => profiles.find((p) => p.id === id);

const create = (data) => {
    const profile = { id: nextId++, ...data };
    profiles.push(profile);
    return profile;
};

const update = (id, data) => {
    const profile = getById(id);
    if (profile) Object.assign(profile, data);
    return profile;
};

const remove = (id) => {
    const index = profiles.findIndex((p) => p.id === id);
    if (index === -1) return false;
    profiles.splice(index, 1);
    return true;
};

module.exports = { getAll, getById, create, update, remove };