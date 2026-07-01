from flask import Flask, request, jsonify
from flask_cors import CORS
from sqlalchemy import create_engine, text
import jwt
import time
import bcrypt
import oqs

app = Flask(__name__)

# ================= CORS (IMPORTANT FOR REACT) =================
CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)

# ================= CONFIG =================
JWT_SECRET = "super-secret-change-this"
JWT_ALGO = "HS256"

engine = create_engine(
    "mysql+pymysql://root:@localhost/quantum",
    future=True
)

# ================= PQC CONFIG =================
KEM_ALGO = "Kyber512"
kem_sessions = {}

# ================= PASSWORD HASH =================
def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode(), hashed.encode())


# ================= HEALTH CHECK =================
@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Flask PQC server running"}), 200


# ================= REGISTER =================
@app.route("/register", methods=["POST"])
def register():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"success": False, "error": "Invalid JSON"}), 400

        username = (data.get("username") or "").strip()
        password = (data.get("password") or "").strip()

        if not username or not password:
            return jsonify({"success": False, "error": "Username and password are required"}), 400

        hashed_password = hash_password(password)

        with engine.begin() as conn:
            # Check if user already exists
            result = conn.execute(
                text("SELECT id FROM reg WHERE username = :username"),
                {"username": username}
            ).fetchone()

            if result:
                return jsonify({"success": False, "error": "User already exists"}), 409

            # Insert new user
            conn.execute(
                text("INSERT INTO reg (username, password) VALUES (:username, :password)"),
                {
                    "username": username,
                    "password": hashed_password
                }
            )

        return jsonify({
            "success": True,
            "message": "User registered successfully"
        }), 201

    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


# ================= INIT KEM =================
@app.route("/kem/init", methods=["POST"])
def kem_init():

    try:
        data = request.get_json(force=True)
        username = data.get("username")

        if not username:
            return jsonify({"error": "username required"}), 400

        with oqs.KeyEncapsulation(KEM_ALGO) as kem:
            public_key = kem.generate_keypair()
            secret_key = kem.export_secret_key()

        kem_sessions[username] = {
            "public_key": public_key,
            "secret_key": secret_key
        }

        print("This is very good")
        return jsonify({
            "success": True,
            "public_key": public_key.hex()
        })

    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


# ================= LOGIN =================
@app.route("/login", methods=["POST"])
def login():
    try:
        data = request.get_json(force=True)

        username = data.get("username", "").strip()
        password = data.get("password", "").strip()
        kem_ct = data.get("kem_ct")

        if not username or not password:
            return jsonify({"success": False, "error": "Missing credentials"}), 400

        # ================= DB CHECK =================
        with engine.begin() as conn:
            row = conn.execute(
                text("SELECT password FROM reg WHERE username=:u"),
                {"u": username}
            ).fetchone()

        if not row:
            return jsonify({"success": False, "error": "User not found"}), 404

        stored_hash = row[0]

        if not verify_password(password, stored_hash):
            return jsonify({"success": False, "error": "Invalid password"}), 401

        # ================= PQC (SAFE GUARD) =================
        shared_secret_hex = ""

        if kem_ct and username in kem_sessions:
            try:
                session = kem_sessions[username]

                with oqs.KeyEncapsulation(KEM_ALGO) as kem:
                    kem.import_secret_key(session["secret_key"])
                    shared_secret = kem.decap(bytes.fromhex(kem_ct))
                    shared_secret_hex = shared_secret.hex()

            except Exception:
                shared_secret_hex = "kem_error"

        # ================= JWT =================
        token = jwt.encode(
            {
                "username": username,
                "exp": time.time() + 3600
            },
            JWT_SECRET,
            algorithm=JWT_ALGO
        )

        return jsonify({
            "success": True,
            "token": token,
            "shared_secret": shared_secret_hex
        })

    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500
    


# ================= RUN (CRITICAL FIX) =================
if __name__ == "__main__":
    app.run(
        host="0.0.0.0",   # 🔥 FIX: allows React to access it
        port=5000,
        debug=True
    )