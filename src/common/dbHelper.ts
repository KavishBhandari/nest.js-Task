import { Model, UpdateQuery, QueryOptions, Types } from 'mongoose';

// ✅ defined outside class
type MongoFilter<T> = {
  [P in keyof T]?: T[P];
} & {
  _id?: string | Types.ObjectId;
};

class DbHelper {

  createData = async <T>(
    model: Model<T>,
    data: T | T[],
    bulkCreate: boolean = false
  ) => {
    if (bulkCreate) {
      return await model.insertMany(data as T[]);
    }
    return await model.create(data as T);
  };

  getData = async <T>(
    model: Model<T>,
    filter: MongoFilter<T>,          // ✅ replaces Partial<T>
    options: QueryOptions = {},
    findOne: boolean = true,
  ) => {
    return findOne ?
      await model.findOne(filter as object, options) :
      await model.find(filter as object, options);
  };

  updateData = async <T>(
    model: Model<T>,
    filter: MongoFilter<T>,          // ✅ replaces Partial<T>
    data: UpdateQuery<T>,
    updateMany: boolean = false,
  ) => {
    return updateMany ?
      await model.updateMany(filter as object, data) :
      await model.updateOne(filter as object, data);
  };

  deleteData = async <T>(
    model: Model<T>,
    filter: MongoFilter<T>,          // ✅ replaces Partial<T>
    deleteMany: boolean = false
  ) => {
    return deleteMany ?
      await model.deleteMany(filter as object) :
      await model.deleteOne(filter as object);
  };

  getAllData = async <T>(
    model: Model<T>,
    filter: MongoFilter<T>,
    options: {
      sort?: Record<string, 1 | -1>;
      skip?: number;
      limit?: number;
      projection?: Record<string, 0 | 1>;
      populate?: {
        path: string;
        model?: string;
        select?: string;
      };
    } = {},
    findOne: boolean = true,
  ) => {
    const { sort, skip, limit, projection, populate } = options;

    if (findOne) {
      const query = model.findOne(filter as object, projection);
      if (populate) query.populate(populate);
      return await query.exec();
    }

    const query = model.find(filter as object, projection);
    if (sort)     query.sort(sort);
    if (skip)     query.skip(skip);
    if (limit)    query.limit(limit);
    if (populate) query.populate(populate);
    return await query.exec() ?? [];
  };
}

export default new DbHelper();