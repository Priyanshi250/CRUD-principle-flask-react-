import pytest
from app import create_app, db
from app.models.task import Task, Comment

def test_create_task(client):
    response = client.post('/api/tasks', json={
        'title': 'Test Task',
        'description': 'Test Description'
    })
    assert response.status_code == 201
    data = response.get_json()
    assert data['title'] == 'Test Task'
    assert data['description'] == 'Test Description'

def test_get_task(client):
    # First create a task
    task = Task(title='Test Task', description='Test Description')
    db.session.add(task)
    db.session.commit()

    response = client.get(f'/api/tasks/{task.id}')
    assert response.status_code == 200
    data = response.get_json()
    assert data['title'] == 'Test Task'
    assert data['description'] == 'Test Description'

def test_update_task(client):
    # First create a task
    task = Task(title='Old Title', description='Old Description')
    db.session.add(task)
    db.session.commit()

    # Update the task
    response = client.put(f'/api/tasks/{task.id}', json={
        'title': 'Updated Title',
        'description': 'Updated Description'
    })
    assert response.status_code == 200
    data = response.get_json()
    assert data['title'] == 'Updated Title'
    assert data['description'] == 'Updated Description'

def test_delete_task(client):
    # First create a task
    task = Task(title='Task to delete', description='Will be deleted')
    db.session.add(task)
    db.session.commit()
    task_id = task.id

    # Delete the task
    response = client.delete(f'/api/tasks/{task_id}')
    assert response.status_code == 204

    # Verify it's deleted
    response = client.get(f'/api/tasks/{task_id}')
    assert response.status_code == 404

def test_add_comment(client):
    # First create a task
    task = Task(title='Test Task')
    db.session.add(task)
    db.session.commit()

    # Add a comment
    response = client.post(f'/api/tasks/{task.id}/comments', json={
        'content': 'Test Comment'
    })
    assert response.status_code == 201
    data = response.get_json()
    assert data['content'] == 'Test Comment'
    assert data['task_id'] == task.id

def test_get_task_comments(client):
    # Create a task with comments
    task = Task(title='Task with comments')
    db.session.add(task)
    db.session.commit()
    
    # Add comments
    comment1 = Comment(content='First comment', task_id=task.id)
    comment2 = Comment(content='Second comment', task_id=task.id)
    db.session.add_all([comment1, comment2])
    db.session.commit()

    # Get comments
    response = client.get(f'/api/tasks/{task.id}/comments')
    assert response.status_code == 200
    comments = response.get_json()
    assert len(comments) == 2
    assert comments[0]['content'] in ['First comment', 'Second comment']
    assert comments[1]['content'] in ['First comment', 'Second comment']

def test_update_comment(client):
    # Create a task and a comment
    task = Task(title='Task')
    comment = Comment(content='Old content', task=task)
    db.session.add_all([task, comment])
    db.session.commit()

    # Update the comment
    response = client.put(f'/api/comments/{comment.id}', json={
        'content': 'Updated content'
    })
    assert response.status_code == 200
    data = response.get_json()
    assert data['content'] == 'Updated content'

def test_delete_comment(client):
    # Create a task and a comment
    task = Task(title='Task')
    comment = Comment(content='To be deleted', task=task)
    db.session.add_all([task, comment])
    db.session.commit()
    comment_id = comment.id

    # Delete the comment
    response = client.delete(f'/api/comments/{comment_id}')
    assert response.status_code == 204

    # Verify it's deleted
    response = client.get(f'/api/tasks/{task.id}/comments')
    comments = response.get_json()
    assert len(comments) == 0
