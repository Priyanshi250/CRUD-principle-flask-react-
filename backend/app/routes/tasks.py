from flask import Blueprint, request, jsonify
from ..models.task import Task, Comment
from .. import db

bp = Blueprint('tasks', __name__, url_prefix='/api')

@bp.route('/')
def index():
    return jsonify({"message": "Task Manager API is running"})

@bp.route('/tasks', methods=['GET'])
def get_tasks():
    tasks = Task.query.all()
    return jsonify([task.to_dict() for task in tasks])

@bp.route('/tasks/<int:task_id>', methods=['GET'])
def get_task(task_id):
    task = Task.query.get_or_404(task_id)
    return jsonify(task.to_dict())

@bp.route('/tasks', methods=['POST'])
def create_task():
    data = request.get_json()
    task = Task(
        title=data['title'],
        description=data.get('description', '')
    )
    db.session.add(task)
    db.session.commit()
    return jsonify(task.to_dict()), 201

@bp.route('/tasks/<int:task_id>', methods=['PUT'])
def update_task(task_id):
    task = Task.query.get_or_404(task_id)
    data = request.get_json()
    task.title = data.get('title', task.title)
    task.description = data.get('description', task.description)
    db.session.commit()
    return jsonify(task.to_dict())

@bp.route('/tasks/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    task = Task.query.get_or_404(task_id)
    db.session.delete(task)
    db.session.commit()
    return '', 204

@bp.route('/tasks/<int:task_id>/comments', methods=['POST'])
def add_comment(task_id):
    task = Task.query.get_or_404(task_id)
    data = request.get_json()
    comment = Comment(content=data['content'], task_id=task_id)
    db.session.add(comment)
    db.session.commit()
    return jsonify(comment.to_dict()), 201

@bp.route('/comments/<int:comment_id>', methods=['PUT'])
def update_comment(comment_id):
    comment = Comment.query.get_or_404(comment_id)
    data = request.get_json()
    comment.content = data['content']
    db.session.commit()
    return jsonify(comment.to_dict())

@bp.route('/comments/<int:comment_id>', methods=['DELETE'])
def delete_comment(comment_id):
    comment = Comment.query.get_or_404(comment_id)
    db.session.delete(comment)
    db.session.commit()
    return '', 204

@bp.route('/tasks/<int:task_id>/comments', methods=['GET'])
def get_task_comments(task_id):
    comments = Comment.query.filter_by(task_id=task_id).all()
    return jsonify([comment.to_dict() for comment in comments])