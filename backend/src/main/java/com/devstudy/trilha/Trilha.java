package com.devstudy.trilha;

import com.devstudy.comum.modelo.EntidadeBase;
import com.devstudy.usuario.Usuario;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "trilhas")
public class Trilha extends EntidadeBase {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "usuario_id", nullable = false, updatable = false)
    private Usuario usuario;

    @Column(nullable = false, length = 150)
    private String titulo;

    @Column
    private String descricao;

    @Column(nullable = false)
    private int posicao;

    protected Trilha() {
        // exigido pelo JPA
    }

    public Trilha(Usuario usuario, String titulo, String descricao, int posicao) {
        this.usuario = usuario;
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