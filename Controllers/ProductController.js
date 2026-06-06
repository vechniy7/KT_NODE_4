import Product from "../models/Product.js"

class ProductController {
    async create(req, res) {
        try {
          const { title, discription, date } = req.body;
          const product = await Product.create({ title, discription, date });
          res.json(product);
        } catch (error) {
          res.status(500).json(`Ошибка при добавлении продукта:`, error);
        }
      }
}

export default new ProductController;