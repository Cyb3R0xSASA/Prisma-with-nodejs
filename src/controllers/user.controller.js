import { PrismaClient } from "../generated/prisma/index.js";
const prisma = new PrismaClient();

const add = async (req, res) => {
    const { firstName, lastName, age } = req.body;
    const user = await prisma.user.create({
        data: { firstName, lastName, age },
    });

    res.json(user);
};

const items = async (req, res) => {
    const allUser = await prisma.user.findMany();
    res.json(allUser);
};

const item = async (req, res) => {
    const user = await prisma.user.findUnique({
        where: {
            id: +req.params.id,
        }
    });
    res.json(user);
};

const update = async (req, res) => {
    const { age, firstName } = req.body;
    const user = await prisma.user.update({ where: { id: +req.params.id }, data: { age, firstName } })
    res.json(user);
};

const remove = async (req, res) => {
    await prisma.user.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'User deleted successfully.' });
}

export default {
    add,
    items,
    item,
    update,
    remove
}