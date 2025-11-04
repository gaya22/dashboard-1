from flask import Flask, render_template
import pandas as pd

app = Flask(__name__, static_url_path='/static')

def raw_data():
    # Read CSV file into DataFrame
    df = pd.read_csv('static/IST_meteo_data_2017_2018_2019.csv')
    # Convert DataFrame to HTML table
    table_html = df.iloc[:100].to_html(classes='table table-striped', index=False)
    return table_html

def FS_data():
    # Read CSV file into DataFrame
    df = pd.read_csv('static/IST_Central_Pav_for_FS.csv')
    # Convert DataFrame to HTML table
    table_html = df.iloc[:100].to_html(classes='table table-striped', index=False)
    return table_html

def model_data():
    # Read CSV file into DataFrame
    df = pd.read_csv('static/IST_Central_Pav_Model.csv')
    # Convert DataFrame to HTML table
    table_html = df.iloc[:30].to_html(classes='table table-striped', index=False)
    return table_html

@app.route('/')
def index():
    # Create a list of dictionaries containing table names and HTML content
    tables = [
        {"name": "table_raw", "html": raw_data()},
        {"name": "table_FS", "html": FS_data()},
        {"name": "table_model", "html": model_data()}
    ]
    return render_template('index.html', tables=tables)

if __name__ == '__main__':
    app.run(debug=True)
