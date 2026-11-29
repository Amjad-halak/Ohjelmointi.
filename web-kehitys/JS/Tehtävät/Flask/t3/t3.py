from flask import Flask, request, jsonify
import json, os

app = Flask(__name__)

DICT_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "dictionary.json")

@app.route("/add")
def add_word():
    en_word = request.args.get("en")
    fi_word = request.args.get("fi")

    if not en_word or not fi_word:
        return {"error": "Missing 'en' or 'fi' parameter"}, 400

    with open(DICT_PATH, "r", encoding="utf-8") as f:
        dictionary = json.load(f)

    en_lower = en_word.lower()
    dictionary[en_lower] = fi_word

    with open(DICT_PATH, "w", encoding="utf-8") as f:
        json.dump(dictionary, f, ensure_ascii=False, indent=4)

    return {"English": en_lower, "Finnish": fi_word}, 201

@app.route("/translate/<word>")
def translate(word):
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