# from flask import Blueprint, request, jsonify
# from app.models.spam_detector import SpamDetector
# from app.models.correctness_checker import CorrectnessChecker
# from app.database.db import save_application, get_statistics

# api = Blueprint('api', __name__)

# @api.route('/submit_application', methods=['POST'])
# def submit_application():
#     data = request.json
#     correctness_checker = CorrectnessChecker()
#     spam_detector = SpamDetector()

#     if not correctness_checker.check(data):
#         return jsonify({'error': 'Invalid application data'}), 400

#     if spam_detector.is_spam(data):
#         return jsonify({'error': 'Application marked as spam'}), 400

#     save_application(data)
#     return jsonify({'message': 'Application submitted successfully'}), 201

# @api.route('/statistics', methods=['GET'])
# def statistics():
#     stats = get_statistics()
#     return jsonify(stats), 200