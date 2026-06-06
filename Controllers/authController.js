import User from "../models/User.js";
import bcrypt from "bcrypt";
import { validationResult } from "express-validator";
import secret from "../config.js";
import jwt from "jsonwebtoken";


const generateAccessToken = (id) => {
  const payload = {
    id,
  };

  return jwt.sign(payload, secret, { expiresIn: "24h" });
};

class authController {
  async registration(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res
          .status(400)
          .json({ message: "Ошибка при регистрации", errors });
      }
      const { name, lastName, surname, age, login, password } = req.body;

      const user = await User.findOne({ login });
      console.log(user);

      if (user) {
        return res
          .status(400)
          .json({ message: "Пользователь с таким именем уже сущесвтует!" });
      }
      const hashPasword = bcrypt.hashSync(password, 7);
      const newUser = await User.create({
        name: name,
        lastName: lastName,
        surname: surname,
        age: age,
        login: login,
        password: hashPasword,
      });
      await newUser.save();
      res.json("Регистраци прошла успешно!");
    } catch (error) {
      res.status(400).json("Ошибка при регистрациии");
      console.log("Ошибка при регистрациии");
    }
  }





  async login(req, res) {
    try {
      const { login, password } = req.body;

      const user = await User.findOne({ login });

      if (!user) {
        return res
          .status(400)
          .json({ message: `Пользователь: ${login} не найден` });
      }

      const validPassword = bcrypt.compareSync(password, user.password);

      if (!validPassword) {
        return res
          .status(400)
          .json({ message: "Введен  неверный логин или пароль" });
      }
      const token = generateAccessToken(user._id);

      return res.json({ token });
    } catch (error) {
      res.status(400).json({ message: "Введен неверный логин или пароль" });
    }
  }
 
}

export default new authController();
