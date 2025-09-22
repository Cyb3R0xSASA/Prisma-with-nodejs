import PrismaConf from "../config/prisma.conf.js";

const add = async (req, res) => {
    const { title, userId, data } = req.body
    const post = await PrismaConf.post.create({
        data: { title, userId, data },
        include: {
            author: {
                select: {
                    firstName: true,
                    lastName: true
                }
            },
        },
    });

    res.json(post);
};

const items = async (req, res) => {
    const { page = 0, limit = 2, title } = req.query;
    const posts = await PrismaConf.post.findMany({
        orderBy: {
            createdAt: 'asc' // desc -> newest first
            // asc -> oldest first
        },
        take: Number(limit),
        skip: Number(page) * Number(limit),
        where: title ? {
            AND: [
                { title: { contains: title } },
                { active: true },
            ],
        }: {},
    });

    res.json(posts);
};

const item = async (req, res) => {
    const post = await PrismaConf.post.findUnique({
        where: {
            id: req.params.id,
        }
    });
    res.json(post);
};

const update = async (req, res) => {
    const { title } = req.body;
    const post = await PrismaConf.post.update({ where: { id: req.params.id }, data: { title } });
    res.json(post);
};

const remove = async (req, res) => {
    await PrismaConf.post.delete({ where: { id: req.params.id } });
    res.json({ message: 'Post deleted successfully' })
}

export default {
    add,
    items,
    item,
    update,
    remove
}