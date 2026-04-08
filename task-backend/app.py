from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

tasks = []

# GET all tasks
@app.route('/tasks', methods=['GET'])
def get_tasks():
    return jsonify(tasks)

# ADD task
@app.route('/tasks', methods=['POST'])
def add_task():
    data = request.get_json()
    data['completed'] = False
    tasks.append(data)
    return jsonify({"message": "Task added"})

# DELETE task
@app.route('/tasks/<int:index>', methods=['DELETE'])
def delete_task(index):
    if index < len(tasks):
        tasks.pop(index)
        return jsonify({"message": "Deleted"})
    return jsonify({"error": "Invalid index"}), 400

# TOGGLE complete
@app.route('/tasks/<int:index>', methods=['PUT'])
def toggle_task(index):
    if index < len(tasks):
        tasks[index]['completed'] = not tasks[index]['completed']
        return jsonify({"message": "Updated"})
    return jsonify({"error": "Invalid index"}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5001)




    