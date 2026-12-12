package com.devstudy.modulo;

import com.devstudy.comum.modelo.EntidadeBase;
import com.devstudy.trilha.Trilha;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "modulos")
public class Modulo extends EntidadeBase {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "trilha_id", nullable = false, updatable = false)
    private Trilha trilha;

    @Column(nullable = false, length = 150)
    private String titulo;

    @Column
    private String descricao;

    @Column(nullable = false)
    private int posicao;

    protected Modulo() {
        // exigido pelo JPA
    }

    public Modulo(Trilha trilha, String titulo, String descricao, int posicao) {
        this.trilha = trilha;
        this.titulo = titulo;
        this.descricao = descricao;
        this.posicao = posicao;
    }

    public void atualizar(String titulo, String descricao) {
        this.titulo = titulo;
        this.descricao = descricao;
    }

    public void definirPosicao(int posicao) {
        this.posicao = posicao;
    }

    public Trilha getTrilha() {
        return trilha;
    }

    public String getTitulo() {
        return titulo;
    }

    public String getDescricao() {
        return descricao;
    }

    public int getPosicao() {
        return posicao;
    }
}