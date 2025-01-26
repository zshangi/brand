from pymongo import MongoClient, typings
from bson import ObjectId


class Survey3Mongo:
    def __init__(self, client: MongoClient):
        self.client = client
        self.db = self.client.surveys
        self.collection = self.db.survey1

    def create(self, document: dict) -> str:
        result = self.collection.insert_one(document)
        return str(result.inserted_id)

    def read(self, id: str) -> dict:
        document = self.collection.find_one({"_id": ObjectId(id)})
        return dict(document)

    def update(self, id: str, document: dict) -> int:
        result = self.collection.update_one(
            {"_id": ObjectId(id)}, {"$set": document})
        return result.modified_count

    def delete(self, id: str) -> int:
        result = self.collection.delete_one({"_id": ObjectId(id)})
        return result.deleted_count
