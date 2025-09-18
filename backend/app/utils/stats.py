def calculate_application_statistics(applications):
    total_applications = len(applications)
    valid_applications = sum(1 for app in applications if app['is_valid'])
    spam_applications = sum(1 for app in applications if app['is_spam'])
    
    return {
        'total_applications': total_applications,
        'valid_applications': valid_applications,
        'spam_applications': spam_applications,
        'valid_percentage': (valid_applications / total_applications * 100) if total_applications > 0 else 0,
        'spam_percentage': (spam_applications / total_applications * 100) if total_applications > 0 else 0,
    }

def get_application_statistics(db_connection):
    applications = db_connection.fetch_all_applications()
    return calculate_application_statistics(applications)