import pandas as pd
import json
import os

def analyze_data():
    # Phase 1: Load complete files and discover structure
    claims_df = pd.read_csv('claims.csv')
    demographics_df = pd.read_csv('cust_demographics.csv')

    print("Phase 1: Initial Structure Discovery")
    print(f"Claims data shape: {claims_df.shape}")
    print(f"Demographics data shape: {demographics_df.shape}")
    print(f"Claims columns: {list(claims_df.columns)}")
    print(f"Demographics columns: {list(demographics_df.columns)}")

    # Check for missing values
    print(f"Claims missing values:\n{claims_df.isnull().sum()}")
    print(f"Demographics missing values:\n{demographics_df.isnull().sum()}")

    # Phase 2: Deep analysis - unique values, stats, patterns
    print("\nPhase 2: Deep Analysis")

    # Claims analysis
    claims_insights = {
        'total_claims': len(claims_df),
        'unique_customers': claims_df['customer_id'].nunique(),
        'incident_causes': claims_df['incident_cause'].value_counts().to_dict(),
        'claim_areas': claims_df['claim_area'].value_counts().to_dict(),
        'claim_types': claims_df['claim_type'].value_counts().to_dict(),
        'police_reports': claims_df['police_report'].value_counts().to_dict(),
        'fraudulent_distribution': claims_df['fraudulent'].value_counts().to_dict(),
        'avg_claims_per_customer': claims_df.groupby('customer_id').size().mean(),
        'total_policy_claims_stats': {
            'mean': claims_df['total_policy_claims'].mean(),
            'median': claims_df['total_policy_claims'].median(),
            'max': claims_df['total_policy_claims'].max(),
            'min': claims_df['total_policy_claims'].min()
        }
    }

    # Demographics analysis
    demographics_insights = {
        'total_customers': len(demographics_df),
        'gender_distribution': demographics_df['gender'].value_counts().to_dict(),
        'state_distribution': demographics_df['State'].value_counts().to_dict(),
        'segment_distribution': demographics_df['Segment'].value_counts().to_dict(),
        'age_distribution': demographics_df['DateOfBirth'].str[-2:].astype(int).value_counts().sort_index().to_dict()
    }

    # Phase 3: Detect structure changes and find groupings
    print("\nPhase 3: Structure Changes and Groupings")

    # Merge datasets for comprehensive analysis
    merged_df = pd.merge(claims_df, demographics_df, left_on='customer_id', right_on='CUST_ID', how='inner')
    print(f"Merged data shape: {merged_df.shape}")

    # Analyze patterns by demographics
    fraud_by_gender = merged_df.groupby('gender')['fraudulent'].value_counts().unstack().to_dict()
    claims_by_segment = merged_df.groupby('Segment')['claim_id'].count().to_dict()
    claims_by_state = merged_df.groupby('State')['claim_id'].count().to_dict()

    # Incident causes by gender
    incident_by_gender = merged_df.groupby('gender')['incident_cause'].value_counts().unstack().to_dict()

    # Phase 4: Save comprehensive insights
    insights = {
        'claims_insights': claims_insights,
        'demographics_insights': demographics_insights,
        'merged_analysis': {
            'fraud_by_gender': fraud_by_gender,
            'claims_by_segment': claims_by_segment,
            'claims_by_state': claims_by_state,
            'incident_by_gender': incident_by_gender,
            'correlation_fraud_claims': merged_df.groupby('fraudulent')['total_policy_claims'].mean().to_dict()
        },
        'data_quality': {
            'claims_completeness': (1 - claims_df.isnull().sum().sum() / (claims_df.shape[0] * claims_df.shape[1])) * 100,
            'demographics_completeness': (1 - demographics_df.isnull().sum().sum() / (demographics_df.shape[0] * demographics_df.shape[1])) * 100
        }
    }

    # Save to JSON
    with open('data_insights.json', 'w') as f:
        json.dump(insights, f, indent=2)

    print("Analysis complete. Insights saved to data_insights.json")

    # Return data for dashboard
    return {
        'claims_df': claims_df.to_dict('records'),
        'demographics_df': demographics_df.to_dict('records'),
        'merged_df': merged_df.to_dict('records'),
        'insights': insights
    }

if __name__ == "__main__":
    analyze_data()