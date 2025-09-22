import PrismaConf from "../config/prisma.conf.js";

const add = async (req, res) => {
    const { firstName, lastName, age } = req.body;
    const user = await PrismaConf.user.create({
        data: { firstName, lastName, age },
    });

    res.json(user);
};

const items = async (req, res) => {
    const allUser = await PrismaConf.user.findMany();
    res.json(allUser);
};

const item = async (req, res) => {
    const user = await PrismaConf.user.findUnique({
        where: {
            id: +req.params.id,
        }
    });
    res.json(user);
};

const update = async (req, res) => {
    const { age, firstName } = req.body;
    const user = await PrismaConf.user.update({ where: { id: +req.params.id }, data: { age, firstName } })
    res.json(user);
};

const remove = async (req, res) => {
    await PrismaConf.user.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'User deleted successfully.' });
}

export default {
    add,
    items,
    item,
    update,
    remove
}