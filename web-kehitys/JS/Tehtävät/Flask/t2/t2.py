from flask import Flask, jsonify
import json, os

app = Flask(__name__)

DICT_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "dictionary.json")

@app.route("/translate/<word>")
def dale(word):
    with open(DICT_PATH, "r", encoding="utf-8") as f:
        dictionary = json.load(f)
        word_lower = word.lower()
        if word_lower in dictionary:
            return {"English": word_lower, "Finnish": dictionary[word_lower]}
        else:
            return {"error": "Word not found"}, 404

@app.route("/words")
def get_words():
    with open(DICT_PATH, "r", encoding="utf-8") as f:
        dictionary = json.load(f)
        return jsonify(list(dictionary.keys()))

if __name__ == "__main__":
    app.run(use_reloader=True, host="127.0.0.1", port=3000)