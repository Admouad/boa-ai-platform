package com.example.boafaqchatbot.dto;

public class AdminStatsDTO {

    private long totalUsers;

    private long totalLoans;

    private long approvedLoans;

    private long rejectedLoans;

    // =========================
    // GETTERS & SETTERS
    // =========================

    public long getTotalUsers() {

        return totalUsers;
    }

    public void setTotalUsers(long totalUsers) {

        this.totalUsers = totalUsers;
    }

    public long getTotalLoans() {

        return totalLoans;
    }

    public void setTotalLoans(long totalLoans) {

        this.totalLoans = totalLoans;
    }

    public long getApprovedLoans() {

        return approvedLoans;
    }

    public void setApprovedLoans(long approvedLoans) {

        this.approvedLoans = approvedLoans;
    }

    public long getRejectedLoans() {

        return rejectedLoans;
    }

    public void setRejectedLoans(long rejectedLoans) {

        this.rejectedLoans = rejectedLoans;
    }
}