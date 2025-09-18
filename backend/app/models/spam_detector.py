from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
import pandas as pd
import joblib

class SpamDetector:
    def __init__(self):
        self.vectorizer = CountVectorizer()
        self.model = MultinomialNB()
        self.is_trained = False

    def train(self, data: pd.DataFrame):
        X = self.vectorizer.fit_transform(data['text'])
        y = data['label']
        self.model.fit(X, y)
        self.is_trained = True

    def predict(self, text: str) -> str:
        if not self.is_trained:
            raise Exception("Model is not trained yet.")
        text_vectorized = self.vectorizer.transform([text])
        prediction = self.model.predict(text_vectorized)
        return prediction[0]

    def save_model(self, model_path: str):
        joblib.dump((self.vectorizer, self.model), model_path)

    def load_model(self, model_path: str):
        self.vectorizer, self.model = joblib.load(model_path)
        self.is_trained = True