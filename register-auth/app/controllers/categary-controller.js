const Categary = require('../models/categary-model');
const categaryValidationSchema = require('../validations/categary-validation');

const categariesCltr = {}

categariesCltr.list = async (req, res) => {
    try {
        const categories = await Categary.find({ user: req.userId })
        res.json(categories)
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'something went wrong' })
    }
}

categariesCltr.create = async (req, res) => {
    const body = req.body
    const { error, value } = categaryValidationSchema.validate(body, { abortEarly: false });
    if (error) {
        return res.status(400).json({ error: error.details })
    }

    try {
        const categoryInDb = await Categary.findOne({ name: value.name, user: req.userId })
        if (categoryInDb) {
            return res.status(400).json({ error: 'category already taken' })
        }
        const category = new Categary(value);
        // category.name = value.name;
        // assign the userId to the object before saving to db
        category.user = req.userId;
        await category.save();
        res.json(category)
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'something went wrong' })
    }
}

categariesCltr.remove = async (req, res) => {
    const id = req.params.id
    try {
        const categary = await Categary.findOneAndDelete({ _id: id, user: req.userId })
        if (!categary) {
            return res.status(404).json({ error: 'record not found' })
        }
        res.json(categary)
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'something went wrong' })
    }
}

categariesCltr.update = async (req, res) => {
    const id = req.params.id
    const body = req.body
    const { error, value } = categaryValidationSchema.validate(body)
    if (error) {
        return res.status(400).json({ error: error.details })
    }
    try {
        const categary = await Categary.findByIdAndUpdate({ _id: id, user: req.userId }, value, { new: true })
        if (!categary) {
            return res.status(404).json({ error: 'record not found' })
        }
        res.json(categary)
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'something went wrong' })
    }
}

categariesCltr.show = async (req, res) => {
    const id = req.params.id;
    try {
        const category = await Categary.findOne({ _id: id, user: req.userId });
        if (!category) {
            return res.status(404).json({ error: "Category not found" });
        }
        res.json(category);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
}

module.exports = categariesCltr