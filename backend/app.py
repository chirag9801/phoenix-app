from flask import Flask, request, jsonify

app = Flask(__name__)

submitted_items = []

# app.py receives the form data and sends back the json response to frontend

@app.route("/submit", methods=["POST"])
def form_handling():
    # get json data sent from frontend
    data = request.get_json()
    submitted_items.append(data)  
    print("Saved data:", data, flush=True)
    item_name = data.get("itemName")
    item_desc = data.get("itemDescription")

    # process the data
    response_msg = f"Received {item_name} with description - {item_desc}"

    return jsonify({"status": "success", "message": response_msg}), 200

@app.route('/data', methods=['GET'])
def view_data():
    return jsonify(submitted_items), 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
