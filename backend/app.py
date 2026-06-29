from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import json
import os

app = Flask(__name__)

# Allow ALL connections
CORS(app, resources={
    r"/*": {
        "origins": "*",
        "methods": ["GET", "POST", "OPTIONS"],
        "allow_headers": ["Content-Type"]
    }
})

MESSAGES_FILE = 'messages.json'

def load_messages():
    if os.path.exists(MESSAGES_FILE):
        with open(MESSAGES_FILE, 'r') as f:
            return json.load(f)
    return []

def save_messages(messages):
    with open(MESSAGES_FILE, 'w') as f:
        json.dump(messages, f, indent=2)

@app.route('/')
def home():
    return jsonify({
        'status': 'online',
        'message': 'Backend is running!'
    })

@app.route('/api/health')
def health():
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/contact', methods=['POST', 'OPTIONS'])
def contact():
    if request.method == 'OPTIONS':
        return '', 200
        
    try:
        data = request.get_json()
        
        name = data.get('name')
        email = data.get('email')
        subject = data.get('subject', 'No Subject')
        message = data.get('message')
        
        print(f"\n📨 New message from {name} ({email})")
        print(f"   Subject: {subject}")
        print(f"   Message: {message}\n")
        
        new_message = {
            'id': len(load_messages()) + 1,
            'name': name,
            'email': email,
            'subject': subject,
            'message': message,
            'timestamp': datetime.now().isoformat(),
            'read': False
        }
        
        messages = load_messages()
        messages.append(new_message)
        save_messages(messages)
        
        return jsonify({
            'success': True,
            'message': f'Thank you {name}! Your message has been received.'
        }), 201
        
    except Exception as e:
        print(f"Error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to process message'
        }), 500

if __name__ == '__main__':
    print("\n" + "="*50)
    print("🌟 BACKEND SERVER STARTING")
    print("="*50)
    print("📍 URL: http://localhost:5000")
    print("📝 API: http://localhost:5000/api/contact")
    print("💚 Health: http://localhost:5000/api/health")
    print("="*50 + "\n")
    app.run(debug=True, port=5000, host='0.0.0.0')