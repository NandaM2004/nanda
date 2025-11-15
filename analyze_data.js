const fs = require('fs');
const path = require('path');

function analyzeData() {
    console.log("Phase 1: Initial Structure Discovery");

    // Read CSV files
    const claimsData = fs.readFileSync('claims.csv', 'utf8');
    const demographicsData = fs.readFileSync('cust_demographics.csv', 'utf8');

    // Parse CSV data
    const parseCSV = (csvText) => {
        const lines = csvText.split('\n').filter(line => line.trim());
        const headers = lines[0].split(',');
        const rows = lines.slice(1).map(line => {
            const values = line.split(',');
            const obj = {};
            headers.forEach((header, index) => {
                obj[header.trim()] = values[index]?.trim() || '';
            });
            return obj;
        });
        return { headers, rows };
    };

    const claims = parseCSV(claimsData);
    const demographics = parseCSV(demographicsData);

    console.log(`Claims data shape: ${claims.rows.length} rows, ${claims.headers.length} columns`);
    console.log(`Demographics data shape: ${demographics.rows.length} rows, ${demographics.headers.length} columns`);

    // Phase 2: Deep analysis
    console.log("\nPhase 2: Deep Analysis");

    const claimsInsights = {
        total_claims: claims.rows.length,
        unique_customers: new Set(claims.rows.map(r => r.customer_id)).size,
        incident_causes: countOccurrences(claims.rows, 'incident_cause'),
        claim_areas: countOccurrences(claims.rows, 'claim_area'),
        claim_types: countOccurrences(claims.rows, 'claim_type'),
        police_reports: countOccurrences(claims.rows, 'police_report'),
        fraudulent_distribution: countOccurrences(claims.rows, 'fraudulent'),
        total_policy_claims_stats: calculateStats(claims.rows.map(r => parseInt(r.total_policy_claims) || 0))
    };

    const demographicsInsights = {
        total_customers: demographics.rows.length,
        gender_distribution: countOccurrences(demographics.rows, 'gender'),
        state_distribution: countOccurrences(demographics.rows, 'State'),
        segment_distribution: countOccurrences(demographics.rows, 'Segment')
    };

    // Phase 3: Structure changes and groupings
    console.log("\nPhase 3: Structure Changes and Groupings");

    // Create customer map for merging
    const customerMap = {};
    demographics.rows.forEach(row => {
        customerMap[row.CUST_ID] = row;
    });

    // Merge data
    const mergedRows = claims.rows
        .filter(claim => customerMap[claim.customer_id])
        .map(claim => ({
            ...claim,
            ...customerMap[claim.customer_id]
        }));

    console.log(`Merged data shape: ${mergedRows.length} rows`);

    // Analyze patterns
    const fraudByGender = groupAndCount(mergedRows, 'gender', 'fraudulent');
    const claimsBySegment = countOccurrences(mergedRows, 'Segment');
    const claimsByState = countOccurrences(mergedRows, 'State');
    const incidentByGender = groupAndCount(mergedRows, 'gender', 'incident_cause');

    // Phase 4: Save comprehensive insights
    const insights = {
        claims_insights: claimsInsights,
        demographics_insights: demographicsInsights,
        merged_analysis: {
            fraud_by_gender: fraudByGender,
            claims_by_segment: claimsBySegment,
            claims_by_state: claimsByState,
            incident_by_gender: incidentByGender,
            correlation_fraud_claims: calculateAverageByGroup(mergedRows, 'fraudulent', 'total_policy_claims')
        },
        data_quality: {
            claims_completeness: calculateCompleteness(claims.rows),
            demographics_completeness: calculateCompleteness(demographics.rows)
        }
    };

    // Save to JSON
    fs.writeFileSync('data_insights.json', JSON.stringify(insights, null, 2));
    console.log("Analysis complete. Insights saved to data_insights.json");

    return {
        claims_rows: claims.rows,
        demographics_rows: demographics.rows,
        merged_rows: mergedRows,
        insights: insights
    };
}

function countOccurrences(data, field) {
    const counts = {};
    data.forEach(row => {
        const value = row[field] || 'Unknown';
        counts[value] = (counts[value] || 0) + 1;
    });
    return counts;
}

function calculateStats(numbers) {
    const sorted = numbers.sort((a, b) => a - b);
    const sum = numbers.reduce((a, b) => a + b, 0);
    return {
        mean: sum / numbers.length,
        median: sorted[Math.floor(numbers.length / 2)],
        max: Math.max(...numbers),
        min: Math.min(...numbers),
        sum: sum
    };
}

function groupAndCount(data, groupField, countField) {
    const groups = {};
    data.forEach(row => {
        const group = row[groupField] || 'Unknown';
        const count = row[countField] || 'Unknown';
        if (!groups[group]) groups[group] = {};
        groups[group][count] = (groups[group][count] || 0) + 1;
    });
    return groups;
}

function calculateAverageByGroup(data, groupField, valueField) {
    const groups = {};
    data.forEach(row => {
        const group = row[groupField] || 'Unknown';
        const value = parseFloat(row[valueField]) || 0;
        if (!groups[group]) {
            groups[group] = { sum: 0, count: 0 };
        }
        groups[group].sum += value;
        groups[group].count += 1;
    });

    const averages = {};
    Object.keys(groups).forEach(group => {
        averages[group] = groups[group].sum / groups[group].count;
    });
    return averages;
}

function calculateCompleteness(data) {
    if (data.length === 0) return 0;
    let totalCells = data.length * Object.keys(data[0]).length;
    let filledCells = 0;
    data.forEach(row => {
        Object.values(row).forEach(value => {
            if (value && value !== '' && value !== 'NA') filledCells++;
        });
    });
    return (filledCells / totalCells) * 100;
}

// Run analysis
const result = analyzeData();
console.log("Analysis completed successfully!");